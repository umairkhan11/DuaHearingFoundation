import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  Share2,
  Shield,
  Microscope,
  CheckCircle,
  AlertTriangle,
  Headphones,
} from "lucide-react";
import { Link } from "react-router-dom";
import blog1 from "../assets/blog1.png";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
});

export default function BlogPreventHearingLoss() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Preventing Acquired Hearing Loss — What Research Suggests",
        text:
          "How everyday noise, aging, and genetics shape risk—and practical ways to protect your hearing.",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const handleFacebookShare = () => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(
      "Preventing Acquired Hearing Loss — What Research Suggests"
    );
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`,
      "_blank",
      "width=600,height=400"
    );
  };

  const handleTwitterShare = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(
      "Preventing Acquired Hearing Loss — evidence‑based protection strategies and emerging research."
    );
    window.open(
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      "_blank",
      "width=600,height=400"
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Top bar with back link + brand stripe */}
      <div className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="container-padded py-4">
          <Link
            to="/hearing-loss"
            className="inline-flex items-center text-white/90 hover:text-white link-underline-hover focus-ring rounded-md"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Hearing Loss
          </Link>
        </div>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* Hero */}
      <section className="relative py-16 bg-brand-gradient overflow-hidden">
        {/* Subtle brand glows */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <motion.div
            aria-hidden
            className="absolute -top-24 left-[-10%] h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--brand-primary), transparent 60%)",
              opacity: 0.35,
            }}
            animate={{ y: [0, -10, 0], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="absolute bottom-[-10%] right-[-10%] h-80 w-80 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--brand-accent), transparent 65%)",
              opacity: 0.35,
            }}
            animate={{ y: [0, 12, 0], opacity: [0.2, 0.45, 0.2] }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
          />
        </div>

        <div className="container-padded max-w-4xl">
          <motion.div {...fadeUp(0)}>
            <div className="inline-flex items-center bg-white/10 rounded-full px-4 py-2 mb-6">
              <Microscope className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">Research Article</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Preventing Hearing Loss: What the Evidence Says
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mt-4 max-w-3xl">
              Everyday sound exposure, age‑related changes, and genetics all play a role.
              Here’s how current research points to smarter protection.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-slate-300 mt-6">
              <div className="flex items-center">
                <CalendarIcon className="w-4 h-4 mr-2" />
                <span>Latest Research</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center hover:text-white transition-colors focus-ring rounded-md"
              >
                <Share2 className="w-4 h-4 mr-2" />
                <span>Share Article</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main */}
      <section className="py-16">
        <div className="container-padded max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Article */}
            <div className="lg:col-span-3">
              <motion.article
                {...fadeUp(0)}
                className="space-y-8"
                aria-labelledby="article-title"
              >
                {/* Featured image */}
                <div className="rounded-2xl overflow-hidden shadow-soft border border-white/10">
                  <img
                    src={blog1}
                    alt="Hearing protection research illustration"
                    className="w-full h-80 object-cover object-center"
                  />
                </div>

                {/* Intro */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/60 border border-white/10">
                  <h2
                    id="article-title"
                    className="text-2xl font-bold text-white mb-3"
                  >
                    The Prevention Shift
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                    Hearing loss isn’t an unavoidable milestone. Research is revealing
                    ways to reduce risk before damage sets in—from smarter listening
                    habits to targeted interventions.
                  </p>
                </div>

                {/* Core areas */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Three Areas to Watch
                  </h3>
                  <div className="space-y-6">
                    <div className="rounded-xl p-6 bg-gradient-to-r from-[color:rgba(0,167,163,0.12)] to-[color:rgba(91,44,131,0.12)] border border-white/10">
                      <div className="flex items-center mb-4">
                        <AlertTriangle className="w-6 h-6 text-amber-400 mr-3" />
                        <h4 className="text-xl font-bold text-white">
                          Noise‑Induced Damage
                        </h4>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        High levels or long durations can overwork hair cells. Limiting
                        exposure and using protection in loud settings matter.
                      </p>
                    </div>

                    <div className="rounded-xl p-6 bg-slate-900/50 border border-white/10">
                      <div className="flex items-center mb-4">
                        <Microscope className="w-6 h-6 text-[color:var(--brand-accent)] mr-3" />
                        <h4 className="text-xl font-bold text-white">
                          Age‑Related Changes
                        </h4>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        Cellular wear can be slowed by healthy habits and routine hearing
                        evaluations, so changes are caught early.
                      </p>
                    </div>

                    <div className="rounded-xl p-6 bg-slate-900/50 border border-white/10">
                      <div className="flex items-center mb-4">
                        <Shield className="w-6 h-6 text-[color:var(--brand-primary)] mr-3" />
                        <h4 className="text-xl font-bold text-white">
                          Genetic Factors
                        </h4>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        Some people are more susceptible. Knowing family history and
                        screening when appropriate can guide prevention.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Breakthroughs */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/50 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Emerging Findings
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <Headphones className="w-5 h-5 text-[color:var(--brand-accent)] mr-2" />
                        <h4 className="font-semibold text-white">
                          Smart Protection
                        </h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Sensors track exposure and prompt safer listening in real time.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <Microscope className="w-5 h-5 text-teal-300 mr-2" />
                        <h4 className="font-semibold text-white">
                          Cellular Repair
                        </h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Preclinical work suggests certain compounds may support hair‑cell
                        recovery after early damage.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <Shield className="w-5 h-5 text-[color:var(--brand-primary)] mr-2" />
                        <h4 className="font-semibold text-white">
                          Genetic Screening
                        </h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Risk profiling can guide personalized prevention plans.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <CheckCircle className="w-5 h-5 text-teal-300 mr-2" />
                        <h4 className="font-semibold text-white">
                          Lifestyle Factors
                        </h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Diet, exercise, sleep, and stress management correlate with
                        healthier hearing outcomes.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Practical prevention */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Practical Ways to Protect Your Hearing
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Based on current evidence, these steps can reduce everyday risk.
                  </p>

                  <div className="space-y-6">
                    {/* Environmental Protection */}
                    <div className="rounded-2xl p-6 bg-gradient-to-r from-[color:rgba(91,44,131,0.18)] to-[color:rgba(0,167,163,0.18)] border border-white/10">
                      <h4 className="text-xl font-bold text-white mb-4">
                        Environmental Protection
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Use noise‑reducing headphones or earplugs in loud settings
                            </span>
                          </div>
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Take listening breaks during extended exposure
                            </span>
                          </div>
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Keep personal‑audio volume moderate
                            </span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Favor quieter venues when possible
                            </span>
                          </div>
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Use a decibel‑meter app to monitor levels
                            </span>
                          </div>
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Model safe listening for children and teens
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Lifestyle */}
                    <div className="rounded-2xl p-6 bg-slate-900/60 border border-white/10">
                      <h4 className="text-xl font-bold text-white mb-4">
                        Lifestyle Factors
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Eat a nutrient‑dense diet (with antioxidants)
                            </span>
                          </div>
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Exercise regularly to support circulation
                            </span>
                          </div>
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Manage stress with recovery time
                            </span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Prioritize sleep for cellular repair
                            </span>
                          </div>
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Avoid smoking and limit alcohol
                            </span>
                          </div>
                          <div className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-200">
                              Stay hydrated throughout the day
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Outlook */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/60 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    The Road Ahead
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    As technology and biology intersect, prevention can become as routine
                    as dental care—guided by smart tools, earlier screening, and informed
                    choices.
                  </p>
                </div>
              </motion.article>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.aside
                {...fadeUp(0.2)}
                className="space-y-6"
                aria-label="Article sidebar"
              >
                {/* About */}
                <div className="rounded-2xl p-6 bg-slate-900/70 border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-3">
                    About This Article
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    A quick overview of emerging prevention science—combining safer
                    listening, healthy habits, and earlier detection.
                  </p>
                </div>

                {/* Quick stats */}
                <div className="rounded-2xl p-6 bg-gradient-to-br from-[color:rgba(91,44,131,0.15)] to-[color:rgba(0,167,163,0.15)] border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Prevention Highlights
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300 flex-1">
                        Smart protection prompts
                      </span>
                      <span className="font-bold text-teal-300 ml-4">Real‑time</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300 flex-1">
                        Early evaluation
                      </span>
                      <span className="font-bold text-teal-300 ml-4">Key</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300 flex-1">
                        Lifestyle impact
                      </span>
                      <span className="font-bold text-teal-300 ml-4">Meaningful</span>
                    </div>
                  </div>
                </div>

                {/* Related */}
                <div className="rounded-2xl p-6 bg-slate-900/70 border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Related Articles
                  </h3>
                  <div className="space-y-3">
                    <Link
                      to="/blog/tinnitus-memory"
                      className="block p-4 rounded-xl bg-slate-950/60 border border-white/10 hover:bg-slate-900/60 transition-colors"
                    >
                      <h4 className="font-semibold text-white mb-1 text-sm">
                        Tinnitus & Memory
                      </h4>
                      <p className="text-xs text-slate-300">
                        How ringing ears may affect focus and recall.
                      </p>
                    </Link>
                    <Link
                      to="/blog/balance-hearing"
                      className="block p-4 rounded-xl bg-slate-950/60 border border-white/10 hover:bg-slate-900/60 transition-colors"
                    >
                      <h4 className="font-semibold text-white mb-1 text-sm">
                        Balance & Hearing
                      </h4>
                      <p className="text-xs text-slate-300">
                        Surprising overlaps between hearing and stability.
                      </p>
                    </Link>
                    <Link
                      to="/blog/social-isolation"
                      className="block p-4 rounded-xl bg-slate-950/60 border border-white/10 hover:bg-slate-900/60 transition-colors"
                    >
                      <h4 className="font-semibold text-white mb-1 text-sm">
                        Social Isolation
                      </h4>
                      <p className="text-xs text-slate-300">
                        Why communication access matters for health.
                      </p>
                    </Link>
                  </div>
                </div>

                {/* CTA */}
                <div className="rounded-2xl p-6 text-white shadow-soft bg-gradient-to-br from-[var(--brand-primary)]/35 to-[var(--brand-accent)]/35 border border-white/10">
                  <h3 className="text-lg font-bold mb-3">
                    Protect Your Hearing
                  </h3>
                  <p className="text-sm text-white/90 mb-4 leading-relaxed">
                    Don’t wait for symptoms. A quick hearing evaluation can set you up
                    with safer listening habits and early support.
                  </p>
                  <Link
                    to="/appointment"
                    className="btn-brand focus-ring w-full justify-center"
                  >
                    <Shield className="w-4 h-4" />
                    Schedule Hearing Test
                  </Link>
                </div>

                {/* Share */}
                <div className="rounded-2xl p-6 bg-slate-900/70 border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Share This Article
                  </h3>
                  <div className="flex gap-3">
                    <button
                      onClick={handleFacebookShare}
                      className="flex-1 btn-outline-brand focus-ring justify-center"
                    >
                      Facebook
                    </button>
                    <button
                      onClick={handleTwitterShare}
                      className="flex-1 btn-outline-brand focus-ring justify-center"
                    >
                      X / Twitter
                    </button>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}