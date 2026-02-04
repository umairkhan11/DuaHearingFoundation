import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  Share2,
  Brain,
  AlertTriangle,
  CheckCircle,
  Activity,
  Headphones,
} from "lucide-react";
import { Link } from "react-router-dom";
import blog3 from "../assets/blog3.png";

/* Shared reveal animation */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
});

export default function BlogTinnitusMemory() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Tinnitus & Cognition — What the Evidence Suggests",
        text:
          "How tinnitus relates to attention, sleep, and memory—plus practical steps that can help.",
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
      "Tinnitus & Cognition — What the Evidence Suggests"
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
      "Tinnitus & Cognition — How ringing in the ears can affect focus and memory, and what may help."
    );
    window.open(
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      "_blank",
      "width=600,height=400"
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Back link bar */}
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

      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* HERO */}
      <section className="relative py-16 bg-brand-gradient overflow-hidden">
        {/* Ambient brand glows */}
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
              <Brain className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">Research Article</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Tinnitus & Cognition: Focus, Memory, and Sleep
            </h1>

            <p className="text-lg md:text-xl text-slate-200 mt-4 max-w-3xl">
              Ringing in the ears can raise listening effort and stress—factors linked to
              reduced attention, disrupted sleep, and difficulties with memory. Early,
              holistic care may help.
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
                Share Article
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BODY */}
      <section className="py-16">
        <div className="container-padded max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* ARTICLE */}
            <div className="lg:col-span-3">
              <motion.article
                {...fadeUp(0)}
                className="space-y-8"
                aria-labelledby="article-title"
              >
                {/* Image */}
                <div className="rounded-2xl overflow-hidden shadow-soft border border-white/10">
                  <img
                    src={blog3}
                    alt="Illustration: tinnitus and cognitive function"
                    className="w-full h-80 object-cover object-center"
                  />
                </div>

                {/* Intro */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/60 border border-white/10">
                  <h2
                    id="article-title"
                    className="text-2xl font-bold text-white mb-3"
                  >
                    Beyond the Ringing
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                    Tinnitus is more than a background sound. For many people it increases
                    listening effort and stress, which can interfere with attention,
                    quality sleep, and memory consolidation.
                  </p>
                </div>

                {/* Cognitive impact */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    How Tinnitus Can Affect Thinking
                  </h3>
                  <div className="space-y-6">
                    <div className="rounded-xl p-6 bg-gradient-to-r from-[color:rgba(255,183,77,0.12)] to-[color:rgba(244,143,177,0.12)] border border-white/10">
                      <div className="flex items-center mb-4">
                        <Brain className="w-6 h-6 text-amber-300 mr-3" />
                        <h4 className="text-xl font-bold text-white">
                          Attention & Focus
                        </h4>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        Persistent internal sound competes for mental resources, making
                        complex tasks and noisy environments more demanding.
                      </p>
                    </div>

                    <div className="rounded-xl p-6 bg-slate-900/50 border border-white/10">
                      <div className="flex items-center mb-4">
                        <Activity className="w-6 h-6 text-[color:var(--brand-accent)] mr-3" />
                        <h4 className="text-xl font-bold text-white">
                          Memory Formation
                        </h4>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        Increased stress and lighter sleep can reduce the brain’s ability
                        to consolidate memories efficiently.
                      </p>
                    </div>

                    <div className="rounded-xl p-6 bg-slate-900/50 border border-white/10">
                      <div className="flex items-center mb-4">
                        <AlertTriangle className="w-6 h-6 text-amber-400 mr-3" />
                        <h4 className="text-xl font-bold text-white">
                          Sleep Disruption
                        </h4>
                      </div>
                      <p className="text-slate-300 leading-relaxed">
                        Nighttime quiet can make tinnitus feel louder, fragmenting sleep
                        and creating a cycle of fatigue that further impacts focus.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick data tiles */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/50 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    What People Commonly Report
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <Brain className="w-5 h-5 text-[color:var(--brand-accent)] mr-2" />
                        <h4 className="font-semibold text-white">Attention Span</h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Many describe shorter sustained attention during demanding tasks.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <Activity className="w-5 h-5 text-teal-300 mr-2" />
                        <h4 className="font-semibold text-white">Working Memory</h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Distraction and fatigue can make it harder to hold and use new
                        information.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <AlertTriangle className="w-5 h-5 text-amber-300 mr-2" />
                        <h4 className="font-semibold text-white">Sleep Quality</h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Difficulties falling or staying asleep are frequently reported.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <CheckCircle className="w-5 h-5 text-teal-300 mr-2" />
                        <h4 className="font-semibold text-white">
                          Benefit from Management
                        </h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        With comprehensive care, many people note improved concentration
                        and sleep.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Why it happens */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Why Tinnitus Can Influence Cognition
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Multiple mechanisms may overlap: increased listening effort,
                    persistent stress response, and disrupted sleep architecture can
                    collectively affect attention and memory processes.
                  </p>
                  <div className="grid gap-6">
                    <div className="rounded-xl p-6 bg-slate-900/50 border border-white/10">
                      <h4 className="text-xl font-bold text-white mb-2">
                        Neural Resource Competition
                      </h4>
                      <p className="text-slate-300">
                        Processing internal sound draws on the same limited cognitive
                        resources used for focus and memory tasks.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-900/50 border border-white/10">
                      <h4 className="text-xl font-bold text-white mb-2">
                        Stress Pathways
                      </h4>
                      <p className="text-slate-300">
                        Ongoing stress can impair memory formation and reduce cognitive
                        flexibility over time.
                      </p>
                    </div>
                    <div className="rounded-xl p-6 bg-slate-900/50 border border-white/10">
                      <h4 className="text-xl font-bold text-white mb-2">
                        Sleep Architecture Changes
                      </h4>
                      <p className="text-slate-300">
                        Fragmented sleep limits restorative stages that support memory
                        consolidation.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Management */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Management Approaches That May Help
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Effective care is often multi‑modal, combining education, sound
                    strategies, and support for sleep and stress.
                  </p>

                  <div className="rounded-2xl p-6 md:p-8 bg-gradient-to-r from-[color:rgba(91,44,131,0.18)] to-[color:rgba(0,167,163,0.18)] border border-white/10">
                    <h4 className="text-xl font-bold text-white mb-6">
                      Evidence‑Informed Strategies
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5" />
                          <div>
                            <h5 className="font-semibold text-white">Sound Therapy</h5>
                            <p className="text-sm text-slate-200">
                              Background sound can reduce perceived loudness and ease
                              listening effort.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5" />
                          <div>
                            <h5 className="font-semibold text-white">CBT & Counseling</h5>
                            <p className="text-sm text-slate-200">
                              Skills to manage distress and improve attention control.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5" />
                          <div>
                            <h5 className="font-semibold text-white">Sleep Hygiene</h5>
                            <p className="text-sm text-slate-200">
                              Consistent routines and environments that support deeper
                              sleep.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5" />
                          <div>
                            <h5 className="font-semibold text-white">Stress Reduction</h5>
                            <p className="text-sm text-slate-200">
                              Practices like breathing or mindfulness to quiet the stress
                              response.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5" />
                          <div>
                            <h5 className="font-semibold text-white">Hearing Aids</h5>
                            <p className="text-sm text-slate-200">
                              Amplification can improve clarity and may lessen tinnitus
                              perception.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-0.5" />
                          <div>
                            <h5 className="font-semibold text-white">Attention Training</h5>
                            <p className="text-sm text-slate-200">
                              Exercises that build focus and working‑memory resilience.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Conclusion */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/60 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Staying Sharp with Support
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    Tinnitus doesn’t have to control your day. With early evaluation and a
                    thoughtful plan, many people regain focus, sleep better, and feel more
                    in control.
                  </p>
                </div>
              </motion.article>
            </div>

            {/* SIDEBAR */}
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
                    A concise overview of how tinnitus relates to attention, memory, and
                    sleep—and practical, supportive steps to consider.
                  </p>
                </div>

                {/* Quick stats */}
                <div className="rounded-2xl p-6 bg-gradient-to-br from-[color:rgba(91,44,131,0.15)] to-[color:rgba(0,167,163,0.15)] border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4">
                    Commonly Reported Effects
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Attention</span>
                      <span className="font-bold text-teal-300">Reduced</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Working Memory</span>
                      <span className="font-bold text-teal-300">Lower</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Sleep Quality</span>
                      <span className="font-bold text-teal-300">Disrupted</span>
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
                        Social Isolation & Hearing
                      </h4>
                      <p className="text-xs text-slate-300">
                        Why staying connected supports well‑being.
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
                        Everyday steps and emerging tools.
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
                        How inner‑ear signals support stability.
                      </p>
                    </Link>
                  </div>
                </div>

                {/* CTA */}
                <div className="rounded-2xl p-6 text-white shadow-soft bg-gradient-to-br from-[var(--brand-primary)]/35 to-[var(--brand-accent)]/35 border border-white/10">
                  <h3 className="text-lg font-bold mb-3">
                    Hearing a Constant Ring?
                  </h3>
                  <p className="text-sm text-white/90 mb-4 leading-relaxed">
                    A focused evaluation can uncover options to ease symptoms and reduce
                    listening effort.
                  </p>
                  <Link
                    to="/appointment"
                    className="btn-brand focus-ring w-full justify-center"
                  >
                    Get Professional Help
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