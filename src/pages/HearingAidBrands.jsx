import { useMemo } from "react";
import { motion } from "framer-motion";
import { Award, Shield, Headphones } from "lucide-react";
import { Link } from "react-router-dom";

/* HHF-style reveal helper */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
});

const brands = [
  {
    id: 1,
    name: "Widex Hearing Aids",
    icon: "/images/Widex.jpg",
    description:
      "A broad family of devices, including options for tinnitus support and direct streaming, with an emphasis on natural sound.",
    link: "https://www.widex.com/en-us/hearing-aids",
  },
  {
    id: 2,
    name: "Starkey Hearing Aids",
    icon: "/images/Starkey.jpg",
    description:
      "Invisible and smartphone connected models, plus wellness focused features in select lines.",
    link: "https://www.starkey.com/hearing-aids",
  },
  {
    id: 3,
    name: "Unitron Hearing Aids",
    icon: "/images/Unitron.jpg",
    description:
      "Award recognized designs with discreet form factors and flexible upgrade paths.",
    link: "https://www.unitron.com/us/en_us/products.html",
  },
  {
    id: 4,
    name: "Signia Hearing Aids",
    icon: "/images/Signia.jpg",
    description:
      "Sleek styles with rechargeable choices and direct Bluetooth streaming in many models.",
    link: "https://www.signiausa.com/hearing-aids/",
  },
  {
    id: 5,
    name: "Oticon Hearing Aids",
    icon: "/images/Oticon.jpg",
    description:
      "An open sound philosophy designed to support access to a richer soundscape.",
    link: "https://www.oticon.com/solutions",
  },
  {
    id: 6,
    name: "ReSound Hearing Aids",
    icon: "/images/ReSound.jpg",
    description:
      "Long experience in wireless connectivity, companion apps, and rechargeable options.",
    link: "https://www.resound.com/en-us/hearing-aids/resound-hearing-aids",
  },
  {
    id: 7,
    name: "Rexton Hearing Aids",
    icon: "/images/Rexton.jpg",
    description:
      "Practical solutions focused on reliability and value.",
    link: "https://www.rexton.com/en/hearing-aids",
  },
  {
    id: 8,
    name: "Phonak Hearing Aids",
    icon: "/images/Phonak.jpg",
    description:
      "Global brand with ecosystem support, rechargeability, and robust connectivity.",
    link: "https://www.phonak.com/us/en/hearing-aids.html",
  },
];

/* Single brand card */
function BrandCard({ brand, idx }) {
  return (
    <motion.div
      {...fadeUp(idx * 0.06)}
      className="card overflow-hidden brand-border-hover"
    >
      {/* Header image on brand wash */}
      <div className="relative p-8 flex items-center justify-center bg-gradient-to-br from-[color:rgba(91,44,131,0.22)] to-[color:rgba(0,167,163,0.18)]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
        <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl p-4">
          <img
            src={brand.icon}
            alt={brand.name}
            className="w-40 h-40 object-contain rounded-xl"
            loading="lazy"
          />
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <a
          href={brand.link}
          target="_blank"
          rel="noopener noreferrer"
          className="link text-white text-2xl font-bold"
        >
          {brand.name}
        </a>
        <p className="text-slate-300 leading-relaxed mt-3 text-justify">
          {brand.description}
        </p>

        <div className="mt-5">
          <a
            href={brand.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-brand focus-ring"
          >
            Learn more
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function HearingAidBrands() {
  const data = useMemo(() => brands, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* HERO */}
      <section className="relative text-white py-20 sm:py-24 overflow-hidden">
        {/* Background: image + brand wash */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `
              linear-gradient( to bottom, rgba(7,11,22,0.72), rgba(7,11,22,0.86) ),
              radial-gradient(60% 60% at 70% 0%, rgba(91,44,131,0.25) 0%, rgba(0,167,163,0.18) 40%, rgba(0,0,0,0) 70% ),
              url('/images/bannerbg.jpg')
            `,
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
          <motion.h1
            {...fadeUp(0)}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
          >
            Hearing Technology Manufacturers — Overview
          </motion.h1>
          <motion.p
            {...fadeUp(0.12)}
            className="text-slate-200 text-lg md:text-xl max-w-3xl mx-auto mt-4 text-justify"
          >
            Explore widely used manufacturers and their public product pages. Choice depends on
            your hearing needs, comfort, and daily listening. Dua Hearing Foundation is a research
            and education nonprofit—we do not provide clinical services.
          </motion.p>

          <motion.div {...fadeUp(0.2)} className="mt-7 flex flex-wrap gap-3 justify-center">
            <Link to="/resources" className="btn-brand focus-ring">
              Explore Resources
            </Link>
            <Link to="/resources/safe-listening" className="btn-outline-brand focus-ring">
              Safe Listening
            </Link>
          </motion.div>
        </div>
      </section>

      {/* BRANDS GRID */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">Explore Leading Brands</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mt-3 text-justify">
              Consider features like size and style, battery life, rechargeability, wireless streaming,
              companion apps, and tinnitus tools. Independent hearing care providers can help compare
              options; we provide neutral education and research updates.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.map((b, idx) => (
              <BrandCard key={b.id} brand={b} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* LEARN MORE (educational CTA) */}
      <section className="relative py-12">
        <div className="container-padded">
          <motion.div
            {...fadeUp(0)}
            className="relative overflow-hidden rounded-2xl px-6 py-10 sm:px-10 sm:py-12 text-center shadow-soft bg-gradient-to-br from-[color:rgba(91,44,131,0.25)] to-[color:rgba(0,167,163,0.25)] border border-white/10"
          >
            <div className="absolute inset-0 pointer-events-none brand-border-hover" />
            <h2 className="text-2xl md:text-3xl font-bold">
              Where to go next
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto mt-2 text-justify">
              Learn how hearing works, compare common device features, and build safer listening habits.
              For individualized advice or fittings, consult independent hearing care providers in your area.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/hearing-aids" className="btn-outline-brand focus-ring">
                Hearing Technology Guide
              </Link>
              <Link to="/research" className="btn-brand focus-ring">
                See Research
              </Link>
            </div>

            <p className="text-xs text-slate-400 mt-4">
              Note: We are a research and education nonprofit. We do not provide clinical services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* HOW TO COMPARE OPTIONS (neutral, non-clinical) */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">How to Compare Options</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mt-3 text-justify">
              Use these lenses to evaluate what fits your day to day listening.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              {...fadeUp(0)}
              className="card p-8 text-center hover:shadow-brand transition-shadow brand-border-hover"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 shadow-teal bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Feature considerations</h3>
              <p className="text-slate-300 text-justify">
                Directional microphones, noise management, rechargeable batteries, Bluetooth,
                app controls, and optional tinnitus tools—match features to real situations.
              </p>
            </motion.div>

            <motion.div
              {...fadeUp(0.08)}
              className="card p-8 text-center hover:shadow-brand transition-shadow brand-border-hover"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 shadow-teal bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Independent guidance</h3>
              <p className="text-slate-300 text-justify">
                A local provider can help interpret hearing results, explain tradeoffs, and
                support realistic expectations about comfort and clarity.
              </p>
            </motion.div>

            <motion.div
              {...fadeUp(0.16)}
              className="card p-8 text-center hover:shadow-brand transition-shadow brand-border-hover"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 shadow-teal bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-accent)]">
                <Headphones className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-2">Care and maintenance</h3>
              <p className="text-slate-300 text-justify">
                Keep devices clean and dry, replace filters as recommended, and store safely.
                Consistent care helps maintain performance over time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}