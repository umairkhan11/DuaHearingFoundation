import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

// --- Framer Motion variants ---
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export default function Subscribe() {
  const [wantsNewsletter, setWantsNewsletter] = useState(true);
  const [magPref, setMagPref] = useState("digital");
  const [topics, setTopics] = useState({
    research: true,
    prevention: true,
    livingWell: false,
    events: false,
  });

  const selectedTopics = useMemo(
    () => Object.keys(topics).filter((k) => topics[k]),
    [topics]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    const payload = {
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      email: form.email.value,
      country: form.country.value,
      city: form.city.value,
      wantsNewsletter,
      magPref,
      topics: selectedTopics,
    };

    console.log("Subscribe payload:", payload);
    alert("Thanks for subscribing! (Demo form)");
  };

  return (
    <main className="relative overflow-hidden">
      {/* BACKGROUND GLOWS */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          aria-hidden
          className="absolute -top-32 right-[-15%] h-[65vmax] w-[65vmax] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(13,59,102,0.35), transparent 60%)",
          }}
          animate={{ y: [0, -12, 0], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-25%] left-[-15%] h-[70vmax] w-[70vmax] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 60% 60%, rgba(42,157,143,0.3), transparent 65%)",
          }}
          animate={{ y: [0, 14, 0], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* HERO */}
      <section className="container-padded py-12 md:py-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h1
            variants={fadeUp}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            Stay connected with{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-indigo-400">
              Dua Hearing Foundation
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-base md:text-lg text-white/80 text-justify leading-relaxed"
          >
            Subscribe for research highlights, prevention guidance, and community
            stories. Receive our free Hearing Health magazine digitally, in print,
            or both.
          </motion.p>
        </motion.div>
      </section>

      {/* FORM */}
      <section className="container-padded pb-12 md:pb-20">
        <motion.form
          onSubmit={handleSubmit}
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl space-y-5"
        >
          {/* INFO */}
          <motion.fieldset
            variants={fadeUp}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
          >
            <legend className="font-semibold text-lg">Your information</legend>

            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label htmlFor="firstName" className="font-medium">First name</label>
                <input
                  id="firstName"
                  name="firstName"
                  required
                  autoComplete="given-name"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan-300/70 transition"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="font-medium">Last name</label>
                <input
                  id="lastName"
                  name="lastName"
                  required
                  autoComplete="family-name"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan-300/70 transition"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="email" className="font-medium">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan-300/70 transition"
                />
              </div>

              <div>
                <label htmlFor="country" className="font-medium">Country</label>
                <input
                  id="country"
                  name="country"
                  autoComplete="country-name"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan-300/70 transition"
                />
              </div>

              <div>
                <label htmlFor="city" className="font-medium">City</label>
                <input
                  id="city"
                  name="city"
                  autoComplete="address-level2"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan-300/70 transition"
                />
              </div>
            </div>
          </motion.fieldset>

          {/* PREFERENCES */}
          <motion.fieldset
            variants={fadeUp}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
          >
            <legend className="font-semibold text-lg">Your preferences</legend>

            {/* Newsletter */}
            <label className="mt-2 flex gap-3 items-start">
              <input
                type="checkbox"
                checked={wantsNewsletter}
                onChange={(e) => setWantsNewsletter(e.target.checked)}
                className="mt-1 h-4 w-4 accent-cyan-400"
              />
              <span className="text-white/80 text-justify">
                <strong>Monthly newsletter</strong> with research updates,
                prevention tips, and events.
              </span>
            </label>

            {/* Magazine format */}
            <div className="mt-4">
              <div className="font-medium">Magazine format</div>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {["digital", "print", "both"].map((opt) => (
                  <label
                    key={opt}
                    className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 cursor-pointer transition hover:bg-white/10"
                  >
                    <input
                      type="radio"
                      name="magPref"
                      value={opt}
                      checked={magPref === opt}
                      onChange={() => setMagPref(opt)}
                      className="accent-cyan-400"
                    />
                    <span className="capitalize">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Topics */}
            <div className="mt-4">
              <div className="font-medium">Topics</div>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries({
                  research: "Research & innovation",
                  prevention: "Prevention & protection",
                  livingWell: "Living well with hearing loss",
                  events: "Events & webinars",
                }).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 cursor-pointer transition hover:bg-white/10"
                  >
                    <input
                      type="checkbox"
                      checked={topics[key]}
                      onChange={(e) =>
                        setTopics((t) => ({ ...t, [key]: e.target.checked }))
                      }
                      className="accent-cyan-400"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </motion.fieldset>

          {/* SUBMIT */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Subscribe free
            </button>
            <span className="text-sm text-white/70 self-center">
              Unsubscribe anytime · Privacy respected
            </span>
          </motion.div>
        </motion.form>
      </section>
    </main>
  );
}