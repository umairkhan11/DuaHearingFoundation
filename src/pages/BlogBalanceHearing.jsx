import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  Share2,
  Activity,
  AlertTriangle,
  CheckCircle,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import blog4 from "../assets/blog4.png";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
});

export default function BlogBalanceHearing() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Balance & Hearing: The Connection",
        text:
          "How inner‑ear health influences balance, posture, and fall risk—what the research suggests.",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const handleFacebookShare = () => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent("Balance & Hearing: The Connection");
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`,
      "_blank",
      "width=600,height=400"
    );
  };

  const handleTwitterShare = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(
      "Balance & Hearing: The Connection — How inner‑ear health influences stability and fall risk."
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
              <Activity className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">Research Article</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Balance & Hearing: How They Work Together
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mt-4 max-w-3xl">
              Inner‑ear health plays a key role in stability and spatial awareness. Here’s
              how hearing supports balance—and practical steps to stay steady on your feet.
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
                    src={blog4}
                    alt="Illustration: connection between hearing and balance"
                    className="w-full h-80 object-cover object-top"
                  />
                </div>

                {/* Intro */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/60 border border-white/10">
                  <h2
                    id="article-title"
                    className="text-2xl font-bold text-white mb-3"
                  >
                    The Inner‑Ear Connection
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                    The inner ear contains the cochlea (hearing) and the vestibular system
                    (balance). When hearing is strained, the brain reallocates attention to
                    decode sound—leaving fewer resources for posture and spatial awareness.
                    That’s why improving hearing can also support steadier movement.
                  </p>
                </div>

                {/* Key findings */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    What the Research Suggests
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-teal-400 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-white mb-2">
                          Shared Neural Networks
                        </h4>
                        <p className="text-slate-300">
                          Hearing and balance signals are processed in connected pathways,
                          so stress or impairment in one system can influence the other.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-teal-400 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-white mb-2">
                          Elevated Fall Risk
                        </h4>
                        <p className="text-slate-300">
                          People with hearing difficulties often report more stumbles—especially
                          in noisy spaces where spatial cues are harder to track.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-teal-400 mr-3 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-white mb-2">
                          Cognitive Load Matters
                        </h4>
                        <p className="text-slate-300">
                          Straining to hear taxes working memory and attention. With fewer
                          cognitive resources available, balance tasks can suffer.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Data tiles */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/50 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    The Numbers at a Glance
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <AlertTriangle className="w-5 h-5 text-amber-400 mr-2" />
                        <h4 className="font-semibold text-white">Fall Risk</h4>
                      </div>
                      <p className="text-3xl font-bold text-amber-300 mb-2">
                        3× Higher
                      </p>
                      <p className="text-slate-300 text-sm">
                        Reported by individuals with untreated hearing loss
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <Shield className="w-5 h-5 text-teal-300 mr-2" />
                        <h4 className="font-semibold text-white">Protection</h4>
                      </div>
                      <p className="text-3xl font-bold text-teal-300 mb-2">40%</p>
                      <p className="text-slate-300 text-sm">
                        Potential risk reduction with effective hearing care
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mechanisms */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    How Hearing Supports Balance
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Researchers point to several overlapping mechanisms that link hearing
                    and postural control.
                  </p>
                  <div className="grid gap-6">
                    <div className="rounded-xl p-6 bg-teal-500/10 border border-teal-400/30">
                      <h4 className="text-xl font-bold text-teal-200 mb-2">
                        Spatial Awareness
                      </h4>
                      <p className="text-teal-100">
                        Directional sound cues help the brain map environments. When hearing
                        is poor, those cues fade, and balance can feel less secure.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-[color:rgba(91,44,131,0.12)] border border-white/10">
                      <h4 className="text-xl font-bold text-white mb-2">
                        Cognitive Resources
                      </h4>
                      <p className="text-slate-200">
                        The brain has limited bandwidth. When listening effort goes up,
                        resources for posture and coordination go down.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-900/50 border border-white/10">
                      <h4 className="text-xl font-bold text-white mb-2">
                        Vestibular Compensation
                      </h4>
                      <p className="text-slate-300">
                        The balance system adapts by leaning on other senses. If hearing is
                        reduced, vestibular input may be overworked—sometimes leading to
                        instability.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Prevention / Treatment */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Protecting Your Balance
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    A proactive plan supports confidence and independence—especially in
                    busy or unfamiliar spaces.
                  </p>
                  <div className="rounded-2xl p-6 md:p-8 bg-gradient-to-r from-[color:rgba(91,44,131,0.18)] to-[color:rgba(0,167,163,0.18)] border border-white/10">
                    <h4 className="text-xl font-bold text-white mb-6">
                      Prevention Strategies
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-200">
                            Regular hearing evaluations
                          </span>
                        </div>
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-200">
                            Early intervention when changes appear
                          </span>
                        </div>
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-200">
                            Balance training and strength exercises
                          </span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-200">
                            Safer home setups (lighting & clutter)
                          </span>
                        </div>
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-200">
                            Assistive listening in challenging venues
                          </span>
                        </div>
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-200">
                            Stay active—consistent movement helps
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Conclusion */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/60 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    A Holistic View of Hearing Health
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    Hearing isn’t just about conversations—it influences balance, safety,
                    and confidence. Protecting your ears can pay dividends across overall
                    well‑being.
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
                {/* About this article */}
                <div className="rounded-2xl p-6 bg-slate-900/70 border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-3">
                    About This Article
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    This overview explores how hearing and balance systems interact, and
                    why proactive hearing care can support steadier movement.
                  </p>
                </div>

                {/* Quick stats */}
                <div className="rounded-2xl p-6 bg-gradient-to-br from-[color:rgba(0,167,163,0.15)] to-[color:rgba(91,44,131,0.15)] border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Balance Stats
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300 flex-1">
                        Fall Risk Increase
                      </span>
                      <span className="font-bold text-teal-300 ml-4">
                        3× Higher
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300 flex-1">
                        Risk Reduction
                      </span>
                      <span className="font-bold text-teal-300 ml-4">
                        40% Less
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300 flex-1">
                        Balance Improvement
                      </span>
                      <span className="font-bold text-teal-300 ml-4">
                        70% Better
                      </span>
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
                      to="/blog/social-isolation"
                      className="block p-4 rounded-xl bg-slate-950/60 border border-white/10 hover:bg-slate-900/60 transition-colors"
                    >
                      <h4 className="font-semibold text-white mb-1 text-sm">
                        Social Isolation & Hearing Loss
                      </h4>
                      <p className="text-xs text-slate-300">
                        How connection and clarity reinforce well‑being.
                      </p>
                    </Link>
                    <Link
                      to="/blog/prevent-hearing-loss"
                      className="block p-4 rounded-xl bg-slate-950/60 border border-white/10 hover:bg-slate-900/60 transition-colors"
                    >
                      <h4 className="font-semibold text-white mb-1 text-sm">
                        Preventing Hearing Loss
                      </h4>
                      <p className="text-xs text-slate-300">
                        Everyday steps to protect your ears.
                      </p>
                    </Link>
                    <Link
                      to="/blog/tinnitus-memory"
                      className="block p-4 rounded-xl bg-slate-950/60 border border-white/10 hover:bg-slate-900/60 transition-colors"
                    >
                      <h4 className="font-semibold text-white mb-1 text-sm">
                        Tinnitus & Focus
                      </h4>
                      <p className="text-xs text-slate-300">
                        What ringing ears might mean for attention.
                      </p>
                    </Link>
                  </div>
                </div>

                {/* CTA card */}
                <div className="rounded-2xl p-6 text-white shadow-soft bg-gradient-to-br from-[var(--brand-primary)]/35 to-[var(--brand-accent)]/35 border border-white/10">
                  <h3 className="text-lg font-bold mb-3">
                    Concerned About Balance?
                  </h3>
                  <p className="text-sm text-white/90 mb-4 leading-relaxed">
                    A hearing evaluation can reveal helpful insights—especially if you’ve
                    noticed unsteadiness or near‑falls.
                  </p>
                  <Link
                    to="/appointment"
                    className="btn-brand focus-ring w-full justify-center"
                  >
                    <Activity className="w-4 h-4" />
                    Schedule Assessment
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