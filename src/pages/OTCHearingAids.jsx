import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  CheckCircle,
  Stethoscope,
  Volume2,
  Settings,
  AlertCircle,
  DollarSign,
  Brain,
  TestTube,
  Sliders,
  Shield,
  ArrowRight,
} from "lucide-react";

/* =========================
   Content (HHF-style copy)
   ========================= */
const keyPoints = [
  {
    icon: AlertCircle,
    title: "Health considerations",
    description:
      "Untreated hearing difficulty is associated with social withdrawal and increased falls risk in some studies. Awareness and timely guidance can support safer, more confident communication. Results vary by person.",
  },
  {
    icon: DollarSign,
    title: "Practical options",
    description:
      "A range of solutions exists—including some lower cost choices. The most helpful option is the one matched to your hearing needs, comfort, and everyday goals.",
  },
  {
    icon: Stethoscope,
    title: "Start with a hearing check",
    description:
      "A hearing check clarifies degree and configuration of change and helps determine when consumer OTC products, clinic fitted devices from independent providers, or medical follow up are appropriate.",
  },
  {
    icon: Brain,
    title: "Clarity and effort",
    description:
      "Well matched devices and appropriate settings can reduce listening effort and support attention—especially in conversation or noisier settings. Experiences differ by device and environment.",
  },
];

const infoSections = [
  {
    id: 1,
    title: "Why a hearing check matters",
    icon: TestTube,
    content:
      "Hearing changes differ by frequency and ear. A hearing check maps what is affected, which ear or ears to support, and the general amplification targets to consider. It can also indicate when to consult a medical professional.",
  },
  {
    id: 2,
    title: "Volume is not the whole story",
    icon: Sliders,
    content:
      "Amplifying everything equally can be uncomfortable or unhelpful. Adjustments by frequency, compression, and maximum output help keep speech clearer while protecting comfort. As needs change, settings may be revisited.",
  },
  {
    id: 3,
    title: "Features that support everyday listening",
    icon: Settings,
    content:
      "Directionality and noise management can help in groups or busier places. Many products add rechargeability, app control, and Bluetooth streaming; some include tinnitus tools. The right mix depends on your daily routines.",
  },
  {
    id: 4,
    title: "OTC and clinic fitted devices",
    icon: Shield,
    content:
      "OTC products can help some adults with simpler needs. Clinic fitted devices from independent providers may include verification measures and custom tips. The most suitable path balances comfort, clarity, support, and budget.",
  },
];

/* =========================
   Animation helpers
   ========================= */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
});

/* =========================
   Small UI blocks
   ========================= */
function KPCard({ point, idx }) {
  const Icon = point.icon;
  return (
    <motion.div
      {...fadeUp(idx * 0.05)}
      className="card p-6 hover:shadow-brand transition-shadow brand-border-hover"
    >
      <div
        className="w-14 h-14 rounded-xl grid place-items-center mb-4 shadow-teal"
        style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
      >
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h4 className="text-white font-semibold">{point.title}</h4>
      <p className="text-slate-300 text-sm mt-1 leading-relaxed text-justify">{point.description}</p>
    </motion.div>
  );
}

function InfoCard({ section, idx }) {
  const Icon = section.icon;
  return (
    <motion.div
      {...fadeUp(idx * 0.06)}
      className="card overflow-hidden brand-border-hover p-0"
    >
      <div className="p-6 bg-slate-900/60 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl grid place-items-center shadow-teal"
            style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
          >
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold">{section.title}</h3>
        </div>
      </div>
      <div className="p-6">
        <p className="text-slate-300 leading-relaxed text-justify">{section.content}</p>
      </div>
    </motion.div>
  );
}

/* =========================
   Page
   ========================= */
export default function OTCHearingAids() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* HERO */}
      <section className="relative py-16 sm:py-20 bg-brand-gradient overflow-hidden">
        {/* Optional background image layer */}
        <div
          className="absolute inset-0 -z-10 opacity-20"
          style={{
            backgroundImage: "url('/images/bannerbg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Ambient brand glows */}
        <div className="pointer-events-none absolute inset-0 -z-10">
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
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />
        </div>

        <div className="container-padded text-center">
          <motion.h1
            {...fadeUp(0)}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
          >
            Considering OTC Hearing Aids?
          </motion.h1>
          <motion.p
            {...fadeUp(0.12)}
            className="text-slate-200 text-lg md:text-xl max-w-3xl mx-auto mt-4 text-justify"
          >
            Learn where they fit, what they can and cannot do, and why a quick hearing check helps set realistic expectations.
          </motion.p>

          <motion.div {...fadeUp(0.2)} className="mt-7 flex flex-wrap gap-3 justify-center">
            <Link to="/resources" className="btn-brand focus-ring">
              Explore Resources
            </Link>
            <Link to="/resources/safe-listening" className="btn-outline-brand focus-ring">
              Safe Listening Tips
            </Link>
          </motion.div>

          <p className="text-xs text-slate-400 mt-4">
            Note: Dua Hearing Foundation is a research and education nonprofit. We do not provide clinical services.
          </p>
        </div>
      </section>

      {/* KEY CONSIDERATIONS */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Important Considerations</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mt-2 text-justify">
              The most helpful option balances clarity, comfort, support, and budget—and aligns with your listening goals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyPoints.map((p, i) => (
              <KPCard key={p.title} point={p} idx={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY A HEARING CHECK MATTERS */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div
            {...fadeUp(0)}
            className="relative overflow-hidden rounded-2xl px-6 py-10 sm:px-10 sm:py-12 shadow-soft bg-slate-900/60 border border-white/10"
          >
            <div className="absolute inset-0 pointer-events-none brand-border-hover" />
            <div
              className="inline-flex items-center rounded-xl px-4 py-2 mb-4 bg-white/10 border border-white/10"
            >
              <Stethoscope className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold">Why a hearing check matters</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Map your needs before choosing</h2>
            <p className="text-slate-300 max-w-3xl mt-3 text-justify">
              A hearing check identifies how much—and which parts of speech—you are missing. With that map,
              it is easier to understand when OTC products may help and when clinic fitted options from independent providers or medical follow up are appropriate.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/resources/how-hearing-works" className="btn-brand focus-ring">
                How Hearing Works
              </Link>
              <Link to="/contact" className="btn-outline-brand focus-ring">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INFORMATION SECTIONS */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">What to Know About Devices</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mt-2 text-justify">
              A quick overview of setup, core features, and the role of independent provider support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {infoSections.map((s, i) => (
              <InfoCard key={s.id} section={s} idx={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER (Educational) */}
      <section className="py-12">
        <div className="container-padded">
          <motion.div
            {...fadeUp(0)}
            className="relative overflow-hidden rounded-2xl px-6 py-10 sm:px-10 sm:py-12 text-center shadow-soft bg-gradient-to-br from-[color:rgba(91,44,131,0.25)] to-[color:rgba(0,167,163,0.25)] border border-white/10"
          >
            <div className="absolute inset-0 pointer-events-none brand-border-hover" />
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-teal"
              style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
            >
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Have questions about OTC options?
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto mt-2 text-justify">
              We share neutral information to help you understand choices and build safer listening habits.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-outline-brand focus-ring">
                <Phone className="w-5 h-5" />
                Contact Us
              </Link>
              <Link to="/newsletter" className="btn-brand focus-ring">
                Subscribe for Updates
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RELATED RESOURCES */}
      <section className="pb-16">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Related Resources</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mt-2 text-justify">
              Explore hearing technology, education topics, and research updates.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Hearing Technology Guide */}
            <motion.div {...fadeUp(0)} className="card p-0 overflow-hidden hover:shadow-brand transition-shadow brand-border-hover">
              <div
                className="h-44 grid place-items-center"
                style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
              >
                <Volume2 className="w-16 h-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">Hearing Technology Guide</h3>
                <p className="text-slate-300 mt-2">
                  Compare common styles, features, and care tips.
                </p>
                <div className="mt-4">
                  <Link to="/hearing-aids" className="btn-outline-brand focus-ring">
                    Learn more
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Education Hub */}
            <motion.div {...fadeUp(0.06)} className="card p-0 overflow-hidden hover:shadow-brand transition-shadow brand-border-hover">
              <div
                className="h-44 grid place-items-center"
                style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
              >
                <Settings className="w-16 h-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">Education Hub</h3>
                <p className="text-slate-300 mt-2">
                  Guides on how hearing works, safe listening, tinnitus, and balance.
                </p>
                <div className="mt-4">
                  <Link to="/resources" className="btn-outline-brand focus-ring">
                    Explore topics
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Research & Webinars */}
            <motion.div {...fadeUp(0.12)} className="card p-0 overflow-hidden hover:shadow-brand transition-shadow brand-border-hover">
              <div
                className="h-44 grid place-items-center"
                style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}
              >
                <ArrowRight className="w-16 h-16 text-white" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">Research and Webinars</h3>
                <p className="text-slate-300 mt-2">
                  Read approachable research highlights and watch recorded talks.
                </p>
                <div className="mt-4">
                  <Link to="/research" className="btn-outline-brand focus-ring">
                    See research
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          <p className="text-xs text-slate-400 mt-6 text-center">
            Note: We are a research and education nonprofit. We do not provide clinical services.
          </p>
        </div>
      </section>
    </div>
  );
}

/* =========================
   TEXT JUSTIFY HELPER
   ========================= */
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.innerHTML = `
    .text-justify {
      text-align: justify;
      text-justify: inter-word;
      hyphens: none;
    }
  `;
  document.head.appendChild(style);
}