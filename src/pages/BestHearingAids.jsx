import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Ear,
  Volume2,
  Settings,
  CheckCircle,
  XCircle,
  Battery,
  Wind,
  Info,
  BookOpen,
  Shield,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

/* HHF-style animation helper */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
});

/* Educational (non-clinical) copy + cleaned hyphens in visible text */
const hearingAidTypes = [
  {
    id: 1,
    title: "Completely in Canal (CIC)",
    icon: Ear,
    description:
      "CIC devices sit fully inside the ear canal for a discreet profile. They are commonly used for mild to moderate hearing loss.",
    pros: [
      "Very discreet appearance",
      "Placement can reduce wind noise",
      "Many users find them comfortable",
    ],
    cons: [
      "Smaller batteries may mean shorter runtime",
      "Sensitive to earwax and moisture",
      "Limited room for advanced features",
    ],
  },
  {
    id: 2,
    title: "In the Ear (ITE)",
    icon: Volume2,
    description:
      "ITE devices occupy the outer ear bowl, allowing easier handling and space for additional features.",
    pros: [
      "Larger size can be easier to handle",
      "Often longer battery life than smaller models",
      "Room for directional microphones and options",
    ],
    cons: [
      "More visible than in canal types",
      "May pick up more wind noise",
      "Can feel bulkier for some people",
    ],
  },
  {
    id: 3,
    title: "In the Canal (ITC)",
    icon: Settings,
    description:
      "ITC devices rest partly in the canal, balancing subtle appearance, comfort, and feature options.",
    pros: [
      "Balanced comfort and performance",
      "Often longer runtime than CIC",
      "Less visible than many behind the ear styles",
    ],
    cons: [
      "More visible than CIC",
      "Earwax can affect performance",
      "Small controls may be harder to adjust",
    ],
  },
  {
    id: 4,
    title: "Receiver in Ear (RIE) / Behind the Ear (BTE)",
    icon: Battery,
    description:
      "RIE/BTE models place most components behind the ear, connecting to a small earpiece with a wire or tube.",
    pros: [
      "Durable and relatively easy to maintain",
      "Suitable for a wide range of hearing levels",
      "Consistent amplification with many feature options",
    ],
    cons: [
      "More visible than canal styles",
      "May interfere with glasses or masks",
      "Can feel less discreet for some people",
    ],
  },
  {
    id: 5,
    title: "Open Fit BTE",
    icon: Wind,
    description:
      "A lightweight BTE design with an open canal feel that can preserve natural acoustics, often used for high frequency changes.",
    pros: [
      "Natural sound with open canal acoustics",
      "Comfortable and lightweight",
      "Useful when high frequencies need emphasis",
    ],
    cons: [
      "Small parts can be fiddly",
      "Generally more visible than canal styles",
      "Less ideal for more severe losses",
    ],
  },
];

function TypeCard({ item, idx }) {
  const Icon = item.icon;
  return (
    <motion.div {...fadeUp(idx * 0.08)} className="card overflow-hidden brand-border-hover">
      {/* Header */}
      <div className="relative p-6 text-white bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
            <Icon className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold flex-1">{item.title}</h3>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <p className="text-slate-300 leading-relaxed mb-6 text-justify">{item.description}</p>

        {/* Pros */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="rounded-full p-1.5 bg-gradient-to-br from-emerald-500 to-teal-600">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-white">Pros</h4>
          </div>
          <ul className="space-y-2">
            {item.pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-300">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="text-sm leading-relaxed text-justify">{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="rounded-full p-1.5 bg-gradient-to-br from-amber-500 to-orange-600">
              <XCircle className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-white">Cons</h4>
          </div>
          <ul className="space-y-2">
            {item.cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-300">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                <span className="text-sm leading-relaxed text-justify">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function BestHearingAids() {
  // Memoize to avoid re-creating array on re-renders
  const types = useMemo(() => hearingAidTypes, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* HERO — educational (non-clinical) */}
      <section className="relative text-white py-20 sm:py-24 overflow-hidden">
        {/* Background: image + brand wash */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient( to bottom, rgba(7,11,22,0.72), rgba(7,11,22,0.85) ),
              radial-gradient(60% 60% at 70% 0%, rgba(91,44,131,0.25) 0%, rgba(0,167,163,0.18) 40%, rgba(0,0,0,0) 70% ),
              url('/images/bannerbg.jpg')
            `,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Ambient glows */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <motion.div
            aria-hidden
            className="absolute -top-24 left-[-10%] h-72 w-72 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, var(--brand-primary), transparent 60%)", opacity: 0.35 }}
            animate={{ y: [0, -10, 0], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="absolute bottom-[-10%] right-[-10%] h-80 w-80 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 65%)", opacity: 0.35 }}
            animate={{ y: [0, 12, 0], opacity: [0.2, 0.45, 0.2] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />
        </div>

        <div className="container-padded text-center">
          <motion.h1 {...fadeUp(0)} className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Hearing Technology: An Educational Guide
          </motion.h1>
          <motion.p
            {...fadeUp(0.12)}
            className="text-slate-200 text-lg md:text-xl max-w-3xl mx-auto mt-4 text-justify"
          >
            Modern hearing technologies aim to improve access to speech cues, reduce listening effort,
            and support connectivity in day to day life. Explore common styles, features, and care tips.
          </motion.p>

          <motion.div {...fadeUp(0.2)} className="mt-7 flex flex-wrap gap-3 justify-center">
            <Link to="/resources" className="btn-brand focus-ring inline-flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Explore Resources
            </Link>
            <Link to="/resources/safe-listening" className="btn-outline-brand focus-ring inline-flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Safe Listening
            </Link>
          </motion.div>
        </div>
      </section>

      {/* TYPES — educational cards */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">Common styles</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mt-3 text-justify">
              Styles vary in size, visibility, battery life, and feature capacity. Your choice should
              consider hearing needs, comfort, and everyday situations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {types.map((item, idx) => (
              <TypeCard key={item.id} item={item} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION SECTIONS (replace clinical “services” with neutral info) */}
      <section className="py-16">
        <div className="container-padded grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* How they work */}
          <motion.div
            {...fadeUp(0)}
            className="card p-8 text-center hover:shadow-brand transition-shadow brand-border-hover"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 shadow-teal bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]">
              <Info className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">How they work</h3>
            <p className="text-slate-300 text-justify">
              Devices process sound to emphasize speech cues and manage background noise. Microphones,
              amplifiers, and receivers are tuned to patterns in everyday listening.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            {...fadeUp(0.08)}
            className="card p-8 text-center hover:shadow-brand transition-shadow brand-border-hover"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 shadow-teal bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Features to consider</h3>
            <p className="text-slate-300 text-justify">
              Directional microphones, noise management, rechargeable batteries, Bluetooth connectivity,
              and app controls may support comfort and clarity. Choose options that fit daily routines.
            </p>
          </motion.div>

          {/* Care and maintenance */}
          <motion.div
            {...fadeUp(0.16)}
            className="card p-8 text-center hover:shadow-brand transition-shadow brand-border-hover"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 shadow-teal bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Care and maintenance</h3>
            <p className="text-slate-300 text-justify">
              Keep devices clean and dry, replace filters as recommended, store safely, and update firmware
              when available. Regular care helps maintain consistent performance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA — informational (no clinical appointments) */}
      <section className="py-16">
        <div className="container-padded text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Keep learning about hearing wellness</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mt-3 text-justify">
            Explore our education hub for guides on safe listening, tinnitus, balance, and the science behind
            hearing and technology.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/resources" className="btn-brand focus-ring inline-flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Explore Resources
            </Link>
            <Link to="/research" className="btn-outline-brand focus-ring inline-flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              See Research
            </Link>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            Note: Dua Hearing Foundation is a research and education nonprofit. We do not provide clinical services.
          </p>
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