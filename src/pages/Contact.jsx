import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import API from "../api";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
});

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) =>
    setFormData((old) => ({ ...old, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const result = await API.submitContact(formData);

      if (result?.success) {
        setSubmitStatus({ type: "success", message: result.message });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setSubmitStatus({
          type: "error",
          message: result?.message || "We couldn’t send your message.",
        });
      }
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setSubmitStatus({
        type: "error",
        message: err?.message || "Failed to send message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)]" />

      {/* HERO */}
      <section className="py-14 sm:py-18 bg-brand-gradient">
        <div className="container-padded text-center max-w-4xl">
          <motion.h1
            {...fadeUp(0)}
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
          >
            Contact Us
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="text-slate-300 text-lg sm:text-xl mt-4 leading-relaxed"
          >
            Have a question about hearing health or services? Send us a message — our team will respond soon.
          </motion.p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-12 sm:py-16">
        <div className="container-padded max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* FORM */}
            <motion.div
              {...fadeUp(0)}
              className="rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur p-6 sm:p-7 shadow-soft"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg grid place-items-center bg-[rgba(91,44,131,0.12)]">
                  <Send className="w-5 h-5 text-[color:var(--brand-accent)]" />
                </div>
                <h2 className="text-xl font-bold">Send us a message</h2>
              </div>

              {/* Status Messages */}
              {submitStatus && (
                <div
                  className={`mb-6 rounded-lg border p-4 ${
                    submitStatus.type === "success"
                      ? "bg-teal-500/10 border-teal-400/60 text-teal-100"
                      : "bg-red-500/10 border-red-400/60 text-red-100"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {submitStatus.message}
                </div>
              )}

              {/* FORM FIELDS */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold mb-2">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-lg px-3 py-2.5 bg-slate-950/60 border border-white/10 text-white placeholder:text-slate-400 focus-ring"
                      placeholder="Full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-lg px-3 py-2.5 bg-slate-950/60 border border-white/10 text-white placeholder:text-slate-400 focus-ring"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    required
                    pattern="^\+?[0-9\s\-]{7,20}$"
                    title="Enter a valid phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg px-3 py-2.5 bg-slate-950/60 border border-white/10 text-white placeholder:text-slate-400 focus-ring"
                    placeholder="e.g., +92 300 1234567"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-lg px-3 py-2.5 bg-slate-950/60 border border-white/10 text-white placeholder:text-slate-400 resize-y focus-ring"
                    placeholder="How can we help?"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full btn-brand focus-ring justify-center ${
                    isSubmitting ? "opacity-90 cursor-wait" : ""
                  }`}
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "Sending…" : "Send Message"}
                </button>
              </form>
            </motion.div>

            {/* INFO PANEL */}
            <div className="space-y-6">

              {/* Address */}
              <motion.div
                {...fadeUp(0.08)}
                className="rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur p-6 sm:p-7 shadow-soft"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg grid place-items-center bg-[rgba(91,44,131,0.12)]">
                    <MapPin className="w-5 h-5 text-[color:var(--brand-accent)]" />
                  </div>
                  <h3 className="text-xl font-bold">Our Office</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full grid place-items-center bg-[rgba(91,44,131,0.12)] shrink-0">
                      <MapPin className="w-4 h-4 text-[color:var(--brand-accent)]" />
                    </div>
                    <div>
                      <p className="font-semibold">Address</p>
                      <p className="text-slate-300 text-sm">
                        Office UG‑65 Rania Mall Bank Road<br />
                        Saddar, Rawalpindi
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full grid place-items-center bg-[rgba(91,44,131,0.12)] shrink-0">
                      <Phone className="w-4 h-4 text-[color:var(--brand-accent)]" />
                    </div>
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-slate-300 text-sm">+92 300 123 4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full grid place-items-center bg-[rgba(91,44,131,0.12)] shrink-0">
                      <Mail className="w-4 h-4 text-[color:var(--brand-accent)]" />
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-slate-300 text-sm">care@duahearing.org</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div
                {...fadeUp(0.16)}
                className="rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur p-6 sm:p-7 shadow-soft"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg grid place-items-center bg-[rgba(91,44,131,0.12)]">
                    <Clock className="w-5 h-5 text-[color:var(--brand-accent)]" />
                  </div>
                  <h3 className="text-xl font-bold">Business Hours</h3>
                </div>

                <div className="divide-y divide-white/5">
                  {[
                    { day: "Monday", hours: "10:00am – 10:00pm" },
                    { day: "Tuesday", hours: "10:00am – 10:00pm" },
                    { day: "Wednesday", hours: "10:00am – 10:00pm" },
                    { day: "Thursday", hours: "10:00am – 10:00pm" },
                    { day: "Friday", hours: "10:00am – 10:00pm" },
                    { day: "Saturday", hours: "10:00am – 10:00pm" },
                    { day: "Sunday", hours: "10:00am – 10:00pm" },
                  ].map((s) => (
                    <div
                      key={s.day}
                      className="py-2 flex items-center justify-between"
                    >
                      <span className="text-sm font-medium">{s.day}</span>
                      <span className="text-sm text-slate-300">{s.hours}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* QUICK CONTACT CTA */}
          <motion.div
            {...fadeUp(0.22)}
            className="mt-10 max-w-xl mx-auto rounded-2xl border border-white/10 bg-gradient-to-r from-[color:rgba(91,44,131,0.15)] to-[color:rgba(0,167,163,0.15)] p-6 text-center"
          >
            <h3 className="text-xl font-bold mb-4">Quick Contact</h3>
            <div className="grid gap-3">
              <a
                href="tel:+923001232863"
                className="btn-brand focus-ring justify-center"
              >
                <Phone className="w-4 h-4" />
                Call Us Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}