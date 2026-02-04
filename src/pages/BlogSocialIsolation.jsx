import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  Share2,
  Users,
  Heart,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import blog2 from "../assets/blog2.jpg";

/* Shared reveal animation */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
});

export default function BlogSocialIsolation() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Social Isolation & Hearing Loss — What the Research Shows",
        text:
          "How hearing difficulties influence connection, confidence, and emotional well-being.",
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
      "Social Isolation & Hearing Loss — What the Research Shows"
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
      "Social Isolation & Hearing Loss — How communication challenges influence emotional health."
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
              <AlertTriangle className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">Research Article</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              How Hearing Loss Impacts Social Connection
            </h1>

            <p className="text-lg md:text-xl text-slate-200 mt-4 max-w-3xl">
              Communication challenges can shape emotional health, confidence, and daily
              connection. Understanding these patterns helps guide early support.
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
                    src={blog2}
                    alt="Illustration: social connections and hearing"
                    className="w-full h-80 object-cover object-top"
                  />
                </div>

                {/* Intro */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/60 border border-white/10">
                  <h2
                    id="article-title"
                    className="text-2xl font-bold text-white mb-3"
                  >
                    When Hearing Becomes Hard, Connection Changes
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                    Listening effort increases dramatically when sounds aren’t clear.
                    Over time, this strain can make conversations feel tiring, and many
                    people pull back from the gatherings they once enjoyed. These shifts
                    aren’t a lack of interest—they’re a response to fatigue and
                    frustration.
                  </p>
                </div>

                {/* Why social withdrawal happens */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Why Social Withdrawal Happens
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-teal-300 mr-3 mt-1" />
                      <div>
                        <h4 className="font-semibold text-white mb-1">
                          Listening Fatigue
                        </h4>
                        <p className="text-slate-300">
                          Straining to follow conversations uses significant mental energy,
                          making socializing feel exhausting.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-teal-300 mr-3 mt-1" />
                      <div>
                        <h4 className="font-semibold text-white mb-1">
                          Communication Frustration
                        </h4>
                        <p className="text-slate-300">
                          Mishearing key parts of discussions can create embarrassment and
                          hesitation to speak up.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <CheckCircle className="w-6 h-6 text-teal-300 mr-3 mt-1" />
                      <div>
                        <h4 className="font-semibold text-white mb-1">
                          Reduced Confidence
                        </h4>
                        <p className="text-slate-300">
                          Difficulty in groups—especially in noise—can impact self‑esteem
                          and lead to gradual withdrawal.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Research highlights */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/50 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Key Research Highlights
                  </h3>

                  <p className="text-slate-300 leading-relaxed mb-6">
                    Studies consistently show that untreated hearing loss is associated
                    with reduced social engagement, higher rates of loneliness, and
                    increased risk for anxiety and depression.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <Users className="w-5 h-5 text-[color:var(--brand-accent)] mr-2" />
                        <h4 className="font-semibold text-white">Social Impact</h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Adults with hearing loss are significantly more likely to limit
                        social activities—especially in noisy or fast‑paced settings.
                      </p>
                    </div>

                    <div className="rounded-xl p-6 bg-slate-950/70 border border-white/10">
                      <div className="flex items-center mb-3">
                        <Heart className="w-5 h-5 text-red-400 mr-2" />
                        <h4 className="font-semibold text-white">Emotional Health</h4>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Emotional strain is common. Many people report tension, sadness,
                        and feeling “left out” due to communication gaps.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Solutions */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Rebuilding Confidence & Connection
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Addressing hearing challenges early helps preserve relationships,
                    independence, and emotional well‑being.
                  </p>

                  <div className="rounded-2xl p-6 bg-gradient-to-r from-[color:rgba(91,44,131,0.18)] to-[color:rgba(0,167,163,0.18)] border border-white/10">
                    <h4 className="text-xl font-bold text-white mb-4">
                      Practical Ways to Stay Connected
                    </h4>

                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-1" />
                        <span className="text-slate-200">
                          Schedule a professional hearing evaluation early
                        </span>
                      </li>

                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-1" />
                        <span className="text-slate-200">
                          Use assistive listening devices in noisy settings
                        </span>
                      </li>

                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-1" />
                        <span className="text-slate-200">
                          Communicate needs openly with family and friends
                        </span>
                      </li>

                      <li className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-teal-300 mr-3 mt-1" />
                        <span className="text-slate-200">
                          Join community groups or peer support programs
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Conclusion */}
                <div className="rounded-2xl p-6 md:p-8 bg-slate-900/60 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Moving Forward with Confidence
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    Hearing loss doesn’t have to limit meaningful connection. With early
                    care, supportive communication, and the right tools, individuals can
                    stay engaged and enjoy the relationships that enrich daily life.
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
                    An overview of how hearing challenges can influence relationships,
                    participation, and emotional health—and why early care matters.
                  </p>
                </div>

                {/* Quick stats */}
                <div className="rounded-2xl p-6 bg-gradient-to-br from-[color:rgba(91,44,131,0.15)] to-[color:rgba(0,167,163,0.15)] border border-white/10">
                  <h3 className="text-lg font-bold text-white mb-4">Key Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Isolation Risk</span>
                      <span className="font-bold text-teal-300">2× Higher</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Depression Risk</span>
                      <span className="font-bold text-teal-300">30% Increase</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Anxiety Risk</span>
                      <span className="font-bold text-teal-300">25% Increase</span>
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
                    <Link
                      to="/blog/tinnitus-memory"
                      className="block p-4 rounded-xl bg-slate-950/60 border border-white/10 hover:bg-slate-900/60 transition-colors"
                    >
                      <h4 className="font-semibold text-white mb-1 text-sm">
                        Tinnitus & Memory
                      </h4>
                      <p className="text-xs text-slate-300">
                        How chronic noise affects attention.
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
                        Evidence‑based ways to protect hearing.
                      </p>
                    </Link>
                  </div>
                </div>

                {/* CTA */}
                <div className="rounded-2xl p-6 text-white shadow-soft bg-gradient-to-br from-[var(--brand-primary)]/35 to-[var(--brand-accent)]/35 border border-white/10">
                  <h3 className="text-lg font-bold mb-3">Need Support?</h3>
                  <p className="text-sm text-white/90 mb-4 leading-relaxed">
                    If hearing challenges are affecting your social life, a tailored
                    evaluation can help you reconnect with ease.
                  </p>
                  <Link
                    to="/appointment"
                    className="btn-brand focus-ring w-full justify-center"
                  >
                    Book Consultation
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