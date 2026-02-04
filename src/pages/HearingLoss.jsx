import React from "react";
import { motion } from "framer-motion";
import {
  Ear,
  Globe,
  AlertTriangle,
  Stethoscope,
  Activity,
  Headphones,
  Heart,
  TrendingUp,
  Newspaper,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import heroImage from "../assets/heroHearing.png";

// Blog images
import blog1 from "../assets/blog1.png";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.png";
import blog4 from "../assets/blog4.png";

/* ============================================
   Content — rewritten to match HHF style
   ============================================ */
const cards = [
  {
    id: 1,
    title: "What is hearing loss?",
    text:
      "Hearing loss affects access to speech detail and everyday sounds. Many people notice increased listening effort or reduced confidence in conversation. Understanding the basics helps guide informed choices and prevention.",
    icon: Ear,
    features: ["Speech clarity", "Listening effort", "Everyday impact", "Early awareness"],
  },
  {
    id: 2,
    title: "How common is it?",
    text:
      "Changes in hearing occur across all ages. Noise exposure, aging, and health factors contribute to risk. Awareness and routine checks support long term hearing wellness.",
    icon: Globe,
    features: ["Across all ages", "Multiple factors", "Prevention helps", "Awareness matters"],
  },
  {
    id: 3,
    title: "Early signs to notice",
    text:
      "Difficulty following speech, more repeats, raising volume, challenges in groups, or fatigue from listening—especially in noisy environments—are common early indicators.",
    icon: AlertTriangle,
    features: ["Muffled voices", "Repeats", "Volume increase", "Group difficulty"],
  },
  {
    id: 4,
    title: "Common causes",
    text:
      "Loud sounds, aging, middle ear conditions, wax buildup, infections, and injuries can all contribute. Many factors often interact over time.",
    icon: Stethoscope,
    features: ["Noise exposure", "Age related", "Middle ear issues", "Mixed factors"],
  },
  {
    id: 5,
    title: "Types of hearing loss",
    text:
      "Conductive loss affects the movement of sound into the inner ear. Sensorineural loss involves inner ear or nerve pathways. Some people experience a combination called mixed loss.",
    icon: Activity,
    features: ["Conductive", "Sensorineural", "Mixed", "Different impacts"],
  },
  {
    id: 6,
    title: "Supportive technologies",
    text:
      "Modern technologies provide improved access to speech cues, reduced effort, and better connectivity in day to day listening. These include devices, apps, and sound management tools.",
    icon: Headphones,
    features: ["Clarity cues", "Connectivity", "Sound tools", "App features"],
  },
  {
    id: 7,
    title: "Why hearing health matters",
    text:
      "Hearing supports communication, relationships, safety, and wellbeing. Staying informed supports confidence and participation in daily life.",
    icon: Heart,
    features: ["Connection", "Learning", "Safety", "Confidence"],
  },
  {
    id: 8,
    title: "Trends to watch",
    text:
      "High volume entertainment, noisy environments, and long headphone use can increase risk. Safer listening habits help protect hearing throughout life.",
    icon: TrendingUp,
    features: ["Noise environments", "Headphone habits", "Safer listening", "Routine monitoring"],
  },
  {
    id: 9,
    title: "Latest research and insights",
    text:
      "Ongoing studies explore prevention, tinnitus, balance, cognition, and new technologies. Staying updated helps people make informed decisions.",
    icon: Newspaper,
    features: ["Prevention", "Tinnitus", "Balance links", "Tech insights"],
  },
];

/* Animation */
const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };
const cardVariant = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function HearingLoss() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* HERO (rewritten to be informational, not clinical) */}
      <section className="relative h-[420px] md:h-[520px] lg:h-[560px] overflow-hidden">
        <img
          src={heroImage}
          alt="People engaging in a conversation outdoors"
          className="absolute inset-0 w-full h-full object-cover brightness-90"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient( to right, rgba(7,11,22,0.82), rgba(7,11,22,0.70) ), radial-gradient(60% 60% at 70% 0%, rgba(91,44,131,0.25) 0%, rgba(0,167,163,0.18) 40%, rgba(0,0,0,0) 70% )",
          }}
        />

        <div className="relative z-10 container-padded h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full md:w-3/4 lg:w-2/3"
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              Understanding hearing health
            </h1>
            <p className="mt-4 text-lg md:text-xl text-slate-200 text-justify">
              Learning how hearing works and what influences change helps people make informed
              decisions and adopt healthier listening habits.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/resources/safe-listening" className="btn-outline-brand focus-ring inline-flex items-center gap-2">
                Safer Listening Resources
              </a>
              <a href="/resources/how-hearing-works" className="btn-brand focus-ring inline-flex items-center gap-2">
                Learn About Hearing
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TOPIC CARDS (educational, neutral, no clinical promises) */}
      <section className="relative overflow-hidden py-16">
        {/* Ambient glows */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <motion.div
            aria-hidden
            className="absolute -top-24 left-[-10%] h-72 w-72 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, var(--brand-primary), transparent 60%)", opacity: 0.22 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="absolute bottom-[-10%] right-[-10%] h-80 w-80 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, var(--brand-accent), transparent 65%)", opacity: 0.22 }}
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />
        </div>

        <div className="container-padded">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center rounded-full px-4 py-2 mb-6 bg-white/10 border border-white/10">
              <Ear className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold text-white">Understanding Hearing Loss</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Know the signs, influences, and tools</h2>
            <p className="text-slate-300 max-w-3xl mx-auto mt-3 text-justify">
              Explore what affects hearing over time and the practical steps that support healthier listening.
            </p>
          </motion.div>

          {/* GRID */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {cards.map((c) => {
              const IconComponent = c.icon;
              return (
                <motion.article
                  key={c.id}
                  className="group relative card overflow-hidden brand-border-hover p-0 flex flex-col h-full"
                  variants={cardVariant}
                >
                  {/* Header */}
                  <div className="relative p-6 bg-slate-900/60 border-b border-white/10 flex-none">
                    <div className="relative z-10">
                      <div
                        className="w-14 h-14 rounded-xl grid place-items-center mb-4 shadow-teal"
                        style={{
                          background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))",
                        }}
                      >
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold">{c.title}</h3>
                      <p className="text-slate-300 mt-2 text-justify">{c.text}</p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="rounded-xl bg-slate-900/50 border border-white/10 p-4 mb-6">
                      <h4 className="text-sm font-semibold text-white mb-3 flex items-center">
                        <span className="w-2 h-2 rounded-full bg-white mr-2" />
                        Key points
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {c.features.map((feature, i) => (
                          <div key={i} className="flex items-center text-sm text-slate-300">
                            <CheckCircle className="w-4 h-4 mr-2 text-teal-300 flex-shrink-0" />
                            <span className="truncate">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href="/resources"
                      className="btn-brand focus-ring w-full justify-center inline-flex items-center gap-2 mt-auto"
                    >
                      <span>Explore resources</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* LATEST RESEARCH */}
      <section className="py-16">
        <div className="container-padded">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center rounded-full px-4 py-2 mb-6 bg-white/10 border border-white/10">
              <Newspaper className="w-5 h-5 mr-2 text-white" />
              <span className="text-sm font-semibold text-white">Latest Research and Insights</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">What we are learning about hearing health</h2>
            <p className="text-slate-300 max-w-3xl mx-auto mt-3 text-justify">
              Explore studies and insights on prevention, tinnitus, balance, technology, and everyday hearing wellness.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                id: 1,
                title: "Preventing Hearing Loss",
                text:
                  "How sound exposure, aging, and genetics influence risk, and ways to build safer listening habits.",
                image: blog1,
                link: "/blog/prevent-hearing-loss",
              },
              {
                id: 2,
                title: "Tinnitus and Cognition",
                text:
                  "Exploring links between tinnitus, attention, sleep, and thinking skills.",
                image: blog3,
                link: "/blog/tinnitus-memory",
              },
              {
                id: 3,
                title: "Social Connection and Hearing",
                text:
                  "How communication access shapes confidence, engagement, and wellbeing.",
                image: blog2,
                link: "/blog/social-isolation",
              },
              {
                id: 4,
                title: "Balance and Hearing",
                text:
                  "Inner ear function supports spatial awareness and stability. Understanding these links can guide healthy habits.",
                image: blog4,
                link: "/blog/balance-hearing",
              },
            ].map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: "easeOut", delay: idx * 0.05 }}
                className="group relative card overflow-hidden brand-border-hover p-0 flex flex-col h-full"
              >
                <div className="w-full h-56 relative overflow-hidden flex-none">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-slate-300 mt-2 text-justify">{item.text}</p>

                  <a
                    href={item.link}
                    className="link text-white mt-4 inline-flex items-center gap-2 font-semibold mt-auto"
                  >
                    Read more <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — rewritten to be educational, not clinical */}
      <section className="py-16">
        <div className="container-padded text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Explore hearing health resources</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mt-3 text-justify">
            Learn how hearing works, what influences change, and how to build healthy listening habits
            that support lifelong hearing wellness.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/resources" className="btn-brand focus-ring">
              Explore Resources
            </a>
            <a href="/contact" className="btn-outline-brand focus-ring">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}