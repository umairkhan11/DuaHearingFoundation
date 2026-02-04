import { motion } from "framer-motion";
import {
  CheckCircle,
  ArrowRight,
  Stethoscope,
  Volume2,
  Shield,
  Heart,
  Headphones,
  Wrench,
} from "lucide-react";

// Assets (map the right ones per card)
import testingBg from "../assets/testing-bg.png";
import fittingBg from "../assets/fitting-bg.png";
import repairBg from "../assets/repair-bg.png";
import tinnitusBg from "../assets/tinnitus-bg.png";
import waxBg from "../assets/earwax-bg.png";
import hpBg from "../assets/hearProtection-bg.png";

import hearingTestIcon from "../assets/deafness.png";
import fittingIcon from "../assets/Aid.png";
import repairIcon from "../assets/repair.png";
import tinnitusIcon from "../assets/tinnitus.png";
import protectionIcon from "../assets/headphones.png";
import earwaxIcon from "../assets/earwax.png";

// ---------- reference-inspired theme ----------
const theme = {
  primary: "#0D3B66",   // deep blue
  primaryDark: "#0A2E50",
  accent: "#2A9D8F",    // teal
  accentSoft: "#E6F4F2",
  cta: "#F4A261",       // warm orange
  cardBlueStart: "#1e40af", // tailwind blue-800
  cardBlueEnd: "#1d4ed8",   // tailwind blue-700
};

/**
 * EDUCATION-FIRST TOPICS (replaces clinic services)
 * - Routes point to /resources/* pages you own or plan to create.
 * - Copy is neutral, research/education oriented, no clinical promises.
 */
const services = [
  {
    label: "Hearing Basics",
    title: "Hearing Basics and Checks",
    description:
      "Understand how hearing works, common signs of change, and what a hearing check can show about degree and type. Learn when to seek an independent provider or medical evaluation.",
    icon: hearingTestIcon,
    bgImage: testingBg,
    route: "/resources/how-hearing-works",
    features: [
      "Degrees and types of hearing loss",
      "What a hearing check shows",
      "When to seek medical care",
      "Self screening considerations",
    ],
    iconComponent: Stethoscope,
  },
  {
    label: "Technology",
    title: "Hearing Technology Guide",
    description:
      "Compare common device styles and features, from rechargeable batteries and app controls to streaming and optional tinnitus tools. Choice depends on everyday routines.",
    icon: fittingIcon,
    bgImage: fittingBg,
    route: "/hearing-aids",
    features: [
      "Common styles and fit overview",
      "Rechargeable and connectivity",
      "Feature tradeoffs by situation",
      "Care and maintenance basics",
    ],
    iconComponent: Headphones,
  },
  {
    label: "Care",
    title: "Care and Maintenance",
    description:
      "Simple steps to keep devices reliable: cleaning and drying, filter and tip changes, safe storage, and when to check firmware or seek independent support.",
    icon: repairIcon,
    bgImage: repairBg,
    route: "/resources/care-maintenance",
    features: [
      "Cleaning and drying",
      "Filters and tips",
      "Firmware and updates",
      "Storage and travel",
    ],
    iconComponent: Wrench,
  },
  {
    label: "Tinnitus",
    title: "Tinnitus Education",
    description:
      "What tinnitus is, common influences, and practical management strategies people explore with independent providers. Research continues to study mechanisms and approaches.",
    icon: tinnitusIcon,
    bgImage: tinnitusBg,
    route: "/resources/tinnitus",
    features: [
      "What tinnitus is and is not",
      "Management strategies overview",
      "Sleep and stress considerations",
      "Research directions",
    ],
    iconComponent: Volume2,
  },
  {
    label: "Prevention",
    title: "Safe Listening and Protection",
    description:
      "Build safer habits with the three D’s of sound exposure: decibels, duration, and distance. Learn about earplug options and everyday headphone practices.",
    icon: protectionIcon,
    bgImage: hpBg,
    route: "/resources/safe-listening",
    features: [
      "Safe decibels and listening time",
      "Time and distance tips",
      "Custom and universal protection overview",
      "Headphone habits",
    ],
    iconComponent: Shield,
  },
  {
    label: "Ear Health",
    title: "Ear Health and Earwax",
    description:
      "Most ears self clean. Learn what to avoid, when earwax may need removal, and when to consult a clinician. Educational guidance only.",
    icon: earwaxIcon,
    bgImage: waxBg,
    route: "/resources/ear-health",
    features: [
      "Self cleaning ear basics",
      "What to avoid in the ear canal",
      "When removal is needed",
      "When to consult a clinician",
    ],
    iconComponent: Heart,
  },
];

// subtle blob animation variants
const blobVariants = {
  initial: { scale: 0.95, opacity: 0.3 },
  animate: {
    scale: [0.95, 1.05, 0.98],
    opacity: [0.25, 0.35, 0.3],
    transition: { duration: 10, repeat: Infinity, repeatType: "mirror" },
  },
};

const Services = () => {
  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(135deg, rgba(240, 249, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      {/* ---------- HERO ---------- */}
      <section
        className="section-padding text-white"
        style={{
          background: `linear-gradient(90deg, ${theme.primary} 0%, ${theme.primaryDark} 100%)`,
        }}
      >
        <div className="max-w-5xl mx-auto text-center px-4">
          <motion.h1
            className="font-bold mb-4 text-white"
            style={{ lineHeight: 1.1 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-3xl sm:text-4xl md:text-5xl">
              Education and Resources
            </span>
          </motion.h1>

          <motion.p
            className="mx-auto text-base sm:text-lg md:text-xl text-blue-100/90 text-justify"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            Research informed hearing education from how hearing works and safe listening,
            to technology features, care, tinnitus basics, and ear health. We are a research and
            education nonprofit; we do not provide clinical services.
          </motion.p>
        </div>
      </section>

      {/* ---------- GRID SECTION ---------- */}
      <section className="relative overflow-hidden py-12 sm:py-14 md:py-16">
        {/* animated background blobs */}
        <motion.div
          variants={blobVariants}
          initial="initial"
          animate="animate"
          className="pointer-events-none absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full blur-3xl"
          style={{ background: `${theme.accentSoft}` }}
        />
        <motion.div
          variants={blobVariants}
          initial="initial"
          animate="animate"
          className="pointer-events-none absolute -bottom-24 -right-24 w-[32rem] h-[32rem] rounded-full blur-3xl"
          style={{ background: "#e6f0ff" }}
        />

        <div className="max-w-7xl mx-auto relative z-10 px-4">
          {/* section header */}
          <motion.div
            className="text-center mb-10 sm:mb-12 md:mb-16"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="inline-flex items-center rounded-full px-4 py-2 mb-5"
              style={{ background: "#e0ecff" }}
            >
              <Headphones className="w-4 h-4 mr-2" color={theme.primary} />
              <span
                className="text-xs sm:text-sm font-semibold"
                style={{ color: theme.primary }}
              >
                Education Topics
              </span>
            </div>

            <h2
              className="font-bold mb-3 text-[1.625rem] sm:text-3xl md:text-4xl"
              style={{ color: theme.primary }}
            >
              Explore Topics
            </h2>

            <p className="max-w-3xl mx-auto text-gray-700 text-sm sm:text-base text-justify">
              Learn at your pace each topic includes plain language guidance and links
              to deeper reading and research updates.
            </p>
          </motion.div>

          {/* cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-6 sm:gap-7 md:gap-8">
            {services.map((service, index) => {
              const IconComponent = service.iconComponent;

              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 26, rotateX: -2 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.06, duration: 0.55 }}
                  whileHover={{ y: -10 }}
                  className="group relative rounded-2xl overflow-hidden h-full flex"
                >
                  {/* animated gradient border on hover */}
                  <div
                    className="absolute inset-0 rounded-2xl p-[1px] transition-opacity opacity-0 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(42,157,143,0.35), rgba(244,162,97,0.35))",
                    }}
                  >
                    <div className="w-full h-full rounded-2xl bg-white" />
                  </div>

                  {/* card core */}
                  <div className="relative bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col w-full">
                    {/* header */}
                    <div
                      className="relative p-6 sm:p-7 md:p-8 text-white min-h-[220px]"
                      style={{
                        background: `linear-gradient(135deg, ${theme.cardBlueStart}, ${theme.cardBlueEnd})`,
                      }}
                    >
                      {/* faint bg image */}
                      <img
                        src={service.bgImage}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover opacity-[0.07] pointer-events-none"
                      />

                      {/* decorative orb */}
                      <motion.div
                        className="absolute -top-10 -right-10 w-40 h-40 rounded-full"
                        style={{ background: "rgba(255,255,255,0.12)" }}
                        initial={{ scale: 0.9, rotate: 0 }}
                        whileHover={{ scale: 1, rotate: 12 }}
                        transition={{ type: "spring", stiffness: 120, damping: 12 }}
                      />

                      <div className="relative z-10">
                        {/* floating icon */}
                        <motion.div
                          className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center shadow-lg"
                          whileHover={{ y: -4, rotate: -2 }}
                          transition={{ type: "spring", stiffness: 200, damping: 14 }}
                        >
                          <img
                            src={service.icon}
                            alt={`${service.label} icon`}
                            className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                          />
                        </motion.div>

                        <h3 className="mt-5 sm:mt-6 text-lg sm:text-xl font-bold leading-tight">
                          {service.title}
                        </h3>

                        <p className="mt-3 text-white/90 text-sm sm:text-[0.95rem] leading-relaxed text-justify">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* body */}
                    <div className="p-6 sm:p-7 flex flex-col grow">
                      <div className="bg-gray-50 rounded-xl p-4 sm:p-5 flex-1">
                        <h4 className="text-xs sm:text-sm font-semibold text-gray-800 mb-3 flex items-center">
                          <span
                            className="w-2 h-2 rounded-full mr-2"
                            style={{ background: theme.accent }}
                          />
                          Key points
                        </h4>

                        <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5">
                          {service.features.map((feature, i) => (
                            <motion.div
                              key={i}
                              className="flex items-center text-[0.9rem] text-gray-700"
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.05 * i }}
                            >
                              <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0 text-emerald-500" />
                              <span className="truncate">{feature}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* CTA pinned at bottom because parent is flex-col grow */}
                      <a
                        href={service.route}
                        className="mt-5 inline-flex items-center font-medium group/link"
                        style={{ color: theme.primary }}
                        aria-label={`Learn more about ${service.label}`}
                      >
                        <span className="text-sm sm:text-[0.95rem]">Learn more</span>
                        <motion.span
                          className="ml-2 inline-flex"
                          whileHover={{ x: 4 }}
                          whileFocus={{ x: 4 }}
                          transition={{ type: "spring", stiffness: 250, damping: 18 }}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </motion.span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <p className="text-xs text-gray-500 mt-10 text-center">
            Note: Dua Hearing Foundation is a research and education nonprofit. We do not provide clinical services.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Services;