import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  Search,
  Share2,
  Printer,
  Battery,
  Volume2,
  Wrench,
  Shield,
  Droplets,
  Smartphone,
  Heart,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

/* ========================================================================
   FULL HHF-STYLE FAQ LIST (merged + adapted for hearing technology focus)
   ======================================================================== */

const faqData = [
  {
    id: 1,
    question: "How can hearing technology support communication and wellbeing?",
    answer:
      "Modern hearing technologies can improve access to speech cues and reduce listening effort, which may help people participate more confidently at home, school, work, and in the community. Experiences differ by device and environment.",
  },
  {
    id: 2,
    question: "Can technology help reduce the perception of tinnitus?",
    answer:
      "Some people report reduced tinnitus perception when using devices that improve audibility or provide gentle sound enrichment. Results vary, and tinnitus research continues to advance.",
  },
  {
    id: 3,
    question: "Why does feedback (whistling) occur?",
    answer:
      "Feedback occurs when amplified sound leaks from the ear and is re‑captured by the microphone. Loose fit, high volume, or objects near the ear—like hands, hats, or masks—can contribute.",
  },
  {
    id: 4,
    question: "Can my device settings be changed over time?",
    answer:
      "Many devices offer adjustable programs for different environments. Adjustments should follow manufacturer guidance and independent professional consultation where appropriate.",
  },
  {
    id: 5,
    question: "Is there a relationship between hearing ability and balance?",
    answer:
      "Hearing and balance systems both reside in the inner ear and communicate with shared brain regions. While devices do not treat balance disorders, improved awareness of environmental sound can support overall orientation.",
  },
  {
    id: 6,
    question: "What are common reasons devices stop working?",
    answer:
      "Typical causes include low batteries or incomplete charging, earwax obstruction, clogged filters, and moisture exposure. Routine cleaning and dry storage help prevent many issues.",
  },
  {
    id: 7,
    question: "Do most devices connect with smartphones?",
    answer:
      "Many devices support Bluetooth® connectivity for calls, media, and apps. Compatibility varies by phone model and operating system—check your device documentation.",
  },
  {
    id: 8,
    question: "Are hearing devices waterproof?",
    answer:
      "Most are water‑resistant for daily moisture exposure but not waterproof. Avoid swimming or showering with devices and store them in a dry kit when needed.",
  },
  {
    id: 9,
    question: "How often should I clean and maintain my devices?",
    answer:
      "Daily wiping, replacing wax guards as recommended, and keeping ports clear helps maintain consistent performance. Follow the manufacturer's cleaning instructions.",
  },
  {
    id: 10,
    question: "How can I extend battery life?",
    answer:
      "Zinc‑air batteries last longer if they 'air up' for a minute after removing the tab. Rechargeable devices last longer with proper charging habits and avoiding heat exposure.",
  },
  {
    id: 11,
    question: "Can older devices be donated or recycled?",
    answer:
      "Some community organizations and nonprofits accept device donations. Check local resources for eligibility and instructions.",
  },

  /* --- Additional HHF-style general hearing questions --- */

  {
    id: 12,
    question: "I think I have a hearing loss. What should I do?",
    answer:
      "A qualified local provider can perform a hearing check to help clarify your hearing profile. Dua Hearing Foundation does not provide clinical services, but we offer educational resources to help you understand common signs and pathways.",
  },
  {
    id: 13,
    question: "I think I have tinnitus. What should I do?",
    answer:
      "An independent hearing or ENT evaluation can help rule out underlying conditions and offer management options. Many people benefit from education, sound strategies, and stress‑focused approaches.",
  },
  {
    id: 14,
    question: "What degrees and types of hearing loss exist?",
    answer:
      "Hearing loss is often classified as mild to profound and described as conductive, sensorineural, or mixed. These categories reflect which part of the hearing pathway is affected.",
  },
  {
    id: 15,
    question: "Is hearing loss permanent?",
    answer:
      "Some forms are temporary while others are long‑term. This depends on the cause, such as noise exposure, aging, ear conditions, or injury.",
  },
  {
    id: 16,
    question: "Are there cures for hearing loss or tinnitus?",
    answer:
      "There is no universal cure, but research continues to explore hair cell repair, synaptic regeneration, biomarkers, and innovative sound‑based methods.",
  },
  {
    id: 17,
    question: "Do you treat patients or provide hearing aids?",
    answer:
      "No. Dua Hearing Foundation is a research and education nonprofit. We do not diagnose, treat, or provide devices.",
  },
  {
    id: 18,
    question: "Do you accept used hearing device donations?",
    answer:
      "We do not accept used devices, but regional service clubs or nonprofits often do.",
  },
  {
    id: 19,
    question: "Do you accept guest articles or research summaries?",
    answer:
      "We welcome educational contributions depending on topic fit and review. Contact us to discuss submissions.",
  },
];

/* ========================================================================
   ILLUSTRATIVE STATS
   ======================================================================== */

const statistics = [
  { value: 60, suffix: "%", label: "Self‑reported relief", icon: Heart },
  { value: 5, suffix: " days", label: "Typical battery cycle", icon: Battery },
  { value: 100, suffix: "%", label: "Communication gains", icon: TrendingUp },
];

/* ========================================================================
   QUICK TIPS
   ======================================================================== */

const quickTips = [
  { icon: Volume2, title: "Daily cleaning", description: "Wipe surfaces and ports and store safely." },
  { icon: Battery, title: "Battery care", description: "Let zinc‑air batteries activate; follow rechargeable instructions." },
  { icon: Wrench, title: "Adjustments", description: "Use device/app settings aligned with your routine." },
  { icon: Shield, title: "Moisture care", description: "Use drying kits; avoid moisture exposure." },
  { icon: Smartphone, title: "Connectivity", description: "Ensure compatibility with your phone or tablet." },
  { icon: Droplets, title: "Water‑resistance", description: "Water‑resistant ≠ waterproof—avoid full moisture." },
];

/* ========================================================================
   COMPONENT START
   ======================================================================== */

export default function HearingAidFAQ() {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(faqData);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) return setFiltered(faqData);
    setFiltered(
      faqData.filter(
        (f) =>
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q)
      )
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* HERO */}
      <section className="py-20 bg-brand-gradient text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Hearing Technology FAQs
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-slate-200 text-lg text-justify">
          Research‑minded answers, everyday strategies, and technology insights.
          Dua Hearing Foundation is an education and research nonprofit; we do not
          provide clinical services.
        </p>

        {/* Search */}
        <div className="mt-8 max-w-xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions…"
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:ring-2 focus:ring-teal-500 outline-none"
          />
        </div>
      </section>

      {/* STATS */}
      <section className="py-16">
        <div className="container-padded grid md:grid-cols-3 gap-8">
          {statistics.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="card p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-brand"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl grid place-items-center bg-brand-gradient">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-5xl font-extrabold mb-2">
                  {s.value}
                  <span className="text-2xl">{s.suffix}</span>
                </div>
                <p className="text-slate-300">{s.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* QUICK TIPS */}
      <section className="py-16">
        <div className="container-padded grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickTips.map((t, i) => {
            const Icon = t.icon;
            return (
              <div
                key={i}
                className="card p-6 hover:shadow-brand transition-shadow brand-border-hover"
              >
                <div
                  className="w-16 h-16 rounded-2xl grid place-items-center mb-4 bg-brand-gradient"
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-semibold mb-1">{t.title}</h4>
                <p className="text-slate-300 text-sm leading-relaxed text-justify">
                  {t.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container-padded max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {filtered.map((faq) => (
              <details
                key={faq.id}
                className="group rounded-2xl border border-white/10 bg-slate-900/60 overflow-hidden hover:shadow-brand transition-all"
              >
                <summary
                  className="flex justify-between items-center px-6 py-4 cursor-pointer [&::-webkit-details-marker]:hidden"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <span
                    className="w-9 h-9 rounded-full bg-brand-gradient grid place-items-center transition-transform duration-300 group-open:rotate-180"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </summary>

                {/* Animated expand using CSS grid */}
                <div className="grid grid-rows-[0fr] group-open:grid-rows-[1fr] transition-[grid-template-rows] duration-300">
                  <div className="overflow-hidden px-6 pb-5 text-slate-300 text-justify leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </details>
            ))}
          </div>

          {/* ACTIONS */}
          <div className="flex justify-center gap-4 mt-10">
            <button
              onClick={() => window.print()}
              className="btn-outline-brand flex items-center gap-2"
            >
              <Printer className="w-5 h-5" />
              Print
            </button>
            <button
              onClick={() => navigator.share?.({ title: "Hearing FAQ", url: location.href })}
              className="btn-outline-brand flex items-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              Share
            </button>
          </div>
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