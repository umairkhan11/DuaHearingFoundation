import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import API from "../api";

import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

// ----------------- Animated Counter -----------------
function AnimatedCounter({ to = 0, duration = 1200, suffix = "" }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(p * to));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [to, duration]);
  return <span aria-label={`${to}${suffix}`}>{value.toLocaleString()}{suffix}</span>;
}

// ----------------- Framer variants -----------------
const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

// ----------------- One-time Payment Modal -----------------
function InnerCheckout({ onClose }) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handlePay = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setSubmitting(true);
    setError("");

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // If 3DS/auth is needed, Stripe will redirect here after completion
        return_url: `${window.location.origin}/donation/success`,
      },
    });

    if (error) {
      setError(error.message || "Payment failed");
      setSubmitting(false);
    } else {
      onClose?.();
    }
  };

  return (
    <div className="fixed inset-0 grid place-items-center bg-black/50 p-4 z-50">
      <div className="w-full max-w-md rounded-xl bg-slate-900 text-white p-5 border border-white/10">
        <h3 className="text-lg font-bold mb-3">Complete your donation</h3>
        <form onSubmit={handlePay} className="space-y-4">
          <PaymentElement />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!stripe || submitting}
              className="ml-auto px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 text-white"
            >
              {submitting ? "Processing…" : "Pay now"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DonationPaymentModal({ clientSecret, open, onClose }) {
  if (!open || !clientSecret) return null;
  const options = { clientSecret, appearance: { theme: "night" } };
  return (
    <Elements stripe={stripePromise} options={options}>
      <InnerCheckout onClose={onClose} />
    </Elements>
  );
}

// ----------------- Page -----------------
export default function Donate() {
  const [frequency, setFrequency] = useState("one-time"); // 'one-time' | 'monthly'
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");
  const [tributeEnabled, setTributeEnabled] = useState(false);
  const [tributeType, setTributeType] = useState("honor"); // honor | memory

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // {type: 'success'|'error', message: string}

  const [checkout, setCheckout] = useState({ open: false, clientSecret: "" });
  const formRef = useRef(null);

  const displayAmount = useMemo(() => {
    const parsed = parseFloat(customAmount);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : amount;
  }, [customAmount, amount]);

  const presetAmounts = [10, 25, 50, 100, 250];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const payload = {
      frequency,
      amount: displayAmount,
      purpose: e.target.purpose.value,
      donor: {
        firstName: e.target.firstName.value,
        lastName: e.target.lastName.value,
        email: e.target.email.value,
      },
      tribute: tributeEnabled
        ? {
            type: tributeType,
            honoree: e.target.honoree?.value || "",
            notifyEmail: e.target.notifyEmail?.value || "",
            message: e.target.message?.value || "",
          }
        : null,
      paymentMethod: e.target.paymentMethod.value,
      consent: e.target.consent.checked,
    };

    try {
      const res = await API.createDonation(payload);

      // Monthly → redirect to Stripe Checkout
      if (payload.frequency === "monthly" && res.checkoutUrl) {
        window.location.href = res.checkoutUrl;
        return;
      }

      // One-time → open Payment Element modal
      if (payload.frequency === "one-time" && res.clientSecret) {
        setCheckout({ open: true, clientSecret: res.clientSecret });
        return;
      }

      setStatus({ type: "error", message: "Unexpected server response. Please try again." });
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: err?.message || "Donation failed. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Soft animated background accents */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <motion.div
            aria-hidden
            className="absolute -top-24 right-[-10%] h-[60vmax] w-[60vmax] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(13,59,102,0.35) 0%, transparent 60%)",
            }}
            animate={{ y: [0, -10, 0], opacity: [0.24, 0.38, 0.24] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="absolute bottom-[-20%] left-[-10%] h-[70vmax] w-[70vmax] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 60% 60%, rgba(42,157,143,0.30) 0%, transparent 65%)",
            }}
            animate={{ y: [0, 12, 0], opacity: [0.18, 0.32, 0.18] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          />
        </div>

        <div className="container-padded py-10 md:py-14">
          <motion.div
            {...fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Your gift helps restore <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-indigo-400">hearing</span> and hope.
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/80 text-justify">
              Every contribution strengthens Dua Hearing Foundation’s community programs, screenings,
              and patient support—so more people can hear life’s important moments again.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={scrollToForm}
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-3 font-semibold text-white shadow-lg shadow-black/20 ring-1 ring-white/10 transition-transform hover:-translate-y-0.5"
                aria-label="Skip to donation form"
              >
                Donate Now
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[{v:750,s:'patients screened annually'},{v:120,s:'hearing devices fitted each year'},{v:30,s:'community outreach events'}].map((stat, i) => (
              <motion.li
                key={stat.s}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: 0.05 * i }}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/20"
              >
                <strong className="block text-2xl md:text-3xl font-bold">
                  <AnimatedCounter to={stat.v} suffix="+" />
                </strong>
                <span className="text-white/70">{stat.s}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* DONATION FORM */}
      <section
        id="donate-form"
        ref={formRef}
        className="container-padded py-10 md:py-14"
        aria-labelledby="donate-heading"
      >
        <motion.header {...fadeUp} className="mx-auto max-w-3xl">
          <h2 id="donate-heading" className="text-2xl md:text-3xl font-bold">Make a secure donation</h2>
          <p className="mt-2 text-white/80 text-justify">
            Your generosity fuels hearing screenings, timely interventions, and education—today and throughout the year.
            Consider becoming a monthly supporter to provide steady, uninterrupted funding for our programs.
          </p>
        </motion.header>

        {/* Status */}
        {status && (
          <div
            className={`mx-auto mt-4 max-w-3xl rounded-lg border p-4 ${
              status.type === "success"
                ? "bg-teal-500/10 border-teal-400/60 text-teal-100"
                : "bg-red-500/10 border-red-400/60 text-red-100"
            }`}
            role="status"
            aria-live="polite"
          >
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mx-auto mt-6 max-w-3xl">
          {/* Frequency */}
          <motion.fieldset {...fadeUp} className="rounded-xl border border-white/10 bg-white/5 p-4">
            <legend className="font-semibold">Gift frequency</legend>
            <div className="mt-3 inline-grid grid-cols-2 overflow-hidden rounded-lg border border-white/10">
              <input
                type="radio" id="freq-once" name="freq" value="one-time"
                className="sr-only"
                checked={frequency === "one-time"}
                onChange={() => setFrequency("one-time")}
              />
              <label
                htmlFor="freq-once"
                className={`px-4 py-2 text-center cursor-pointer transition ${
                  frequency === "one-time" ? "bg-gradient-to-r from-indigo-500/30 to-cyan-400/30" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                One‑time
              </label>

              <input
                type="radio" id="freq-monthly" name="freq" value="monthly"
                className="sr-only"
                checked={frequency === "monthly"}
                onChange={() => setFrequency("monthly")}
              />
              <label
                htmlFor="freq-monthly"
                className={`px-4 py-2 text-center cursor-pointer transition ${
                  frequency === "monthly" ? "bg-gradient-to-r from-indigo-500/30 to-cyan-400/30" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                Monthly
              </label>
            </div>
          </motion.fieldset>

          {/* Amount */}
          <motion.fieldset {...fadeUp} className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
            <legend className="font-semibold">Donation amount</legend>
            <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
              {presetAmounts.map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`rounded-lg border px-3 py-2 font-semibold transition
                    ${amount === v && !customAmount
                      ? "border-transparent bg-gradient-to-r from-indigo-500/40 to-cyan-400/40"
                      : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                  onClick={() => { setAmount(v); setCustomAmount(""); }}
                >
                  ${v}
                </button>
              ))}
              <div className="relative">
                <label htmlFor="customAmount" className="sr-only">Custom amount</label>
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/60">$</span>
                <input
                  id="customAmount"
                  inputMode="decimal"
                  placeholder="Custom"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  aria-label="Custom donation amount"
                  className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-6 pr-3 text-white placeholder-white/50 outline-none ring-0 focus:border-cyan-300/70"
                />
              </div>
            </div>
            <p className="mt-2 text-sm text-white/70">
              You’re donating <strong>${displayAmount.toFixed(2)}</strong> {frequency === "monthly" ? "each month" : "today"}.
            </p>
          </motion.fieldset>

          {/* Purpose */}
          <motion.div {...fadeUp} className="mt-4">
            <label htmlFor="purpose" className="font-medium">Direct my gift to</label>
            <select
              id="purpose"
              name="purpose"
              defaultValue="general"
              className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan-300/70"
            >
              <option value="general">Where it’s needed most</option>
              <option value="screenings">Free screenings</option>
              <option value="devices">Hearing devices fund</option>
              <option value="education">Community education &amp; awareness</option>
            </select>
          </motion.div>

          {/* Tribute */}
          <motion.fieldset {...fadeUp} className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
            <legend className="font-semibold">Tribute (optional)</legend>

            <label className="mt-2 flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={tributeEnabled}
                onChange={(e) => setTributeEnabled(e.target.checked)}
                aria-checked={tributeEnabled}
                className="h-4 w-4 accent-cyan-400"
              />
              <span>Make this gift in someone’s honor or memory</span>
            </label>

            {tributeEnabled && (
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="tributeType" className="font-medium">Tribute type</label>
                  <select
                    id="tributeType"
                    value={tributeType}
                    onChange={(e) => setTributeType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none focus:border-cyan-300/70"
                  >
                    <option value="honor">In honor of</option>
                    <option value="memory">In memory of</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="honoree" className="font-medium">Honoree’s name</label>
                  <input
                    id="honoree"
                    name="honoree"
                    placeholder="Full name"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/50 outline-none focus:border-cyan-300/70"
                  />
                </div>
                <div>
                  <label htmlFor="notifyEmail" className="font-medium">Notify someone (email)</label>
                  <input
                    id="notifyEmail"
                    name="notifyEmail"
                    type="email"
                    placeholder="recipient@email.com"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/50 outline-none focus:border-cyan-300/70"
                  />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="message" className="font-medium">Message (optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="A personal note to the honoree or family"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white placeholder-white/50 outline-none focus:border-cyan-300/70"
                  />
                </div>
              </div>
            )}

            <p className="mt-2 text-sm text-white/70">
              Tribute gifts are a meaningful way to celebrate a loved one while supporting better hearing for all.
            </p>
          </motion.fieldset>

          {/* Donor details */}
          <motion.div {...fadeUp} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label htmlFor="firstName" className="font-medium">First name</label>
              <input
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                required
                className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none placeholder-white/50 focus:border-cyan-300/70"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="font-medium">Last name</label>
              <input
                id="lastName"
                name="lastName"
                autoComplete="family-name"
                required
                className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none placeholder-white/50 focus:border-cyan-300/70"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="email" className="font-medium">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-1 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-white outline-none placeholder-white/50 focus:border-cyan-300/70"
              />
            </div>
          </motion.div>

          {/* Payment */}
          <motion.fieldset {...fadeUp} className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
            <legend className="font-semibold">Payment method</legend>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { value: "card", label: "Credit / Debit Card", checked: true },
                { value: "wallet", label: "Mobile Wallet (Apple/Google Pay)" },
                { value: "bank", label: "Bank Transfer" },
                { value: "paypal", label: "PayPal" },
              ].map((pm) => (
                <label
                  key={pm.value}
                  className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 transition hover:bg-white/10"
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={pm.value}
                    defaultChecked={pm.checked}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  <span>{pm.label}</span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-white/70">
              We also welcome non‑cash gifts and DAF contributions, and many employers match donations.
            </p>
          </motion.fieldset>

          {/* Consent + Submit */}
          <motion.div {...fadeUp} className="mt-4">
            <label className="flex items-center gap-2 text-white/80">
              <input type="checkbox" name="consent" defaultChecked className="h-4 w-4 accent-cyan-400" />
              <span>I’d like to receive occasional updates and impact reports.</span>
            </label>

            <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex w-full sm:w-auto items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-3 font-semibold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 ${
                  isSubmitting ? "opacity-90 cursor-wait" : ""
                }`}
              >
                {frequency === "monthly" ? "Start Monthly Gift" : "Donate Now"} — ${displayAmount.toFixed(0)}
              </button>
              <p className="text-sm text-white/70">Secure form • You’ll receive an email receipt automatically.</p>
            </div>
          </motion.div>
        </form>
      </section>

      {/* CONTACT */}
      <section className="container-padded py-10 md:py-16" aria-labelledby="contact-heading">
        <motion.h2 {...fadeUp} className="text-2xl md:text-3xl font-bold">Need help with your donation?</motion.h2>
        <motion.p {...fadeUp} className="mt-2 max-w-3xl text-white/80 text-justify">
          We’re here to help with bank transfers, DAF grants, corporate matching, and tribute gifts.{" "}
          Email <a href="mailto:donate@duahearing.org" className="text-cyan-300 hover:text-cyan-200">donate@duahearing.org</a> or call{" "}
          <a href="tel:+00000000000" className="text-cyan-300 hover:text-cyan-200">+00 000 000 000</a>.
        </motion.p>
      </section>

      {/* One-time modal */}
      <DonationPaymentModal
        open={checkout.open}
        clientSecret={checkout.clientSecret}
        onClose={() => setCheckout({ open: false, clientSecret: "" })}
      />
    </main>
  );
}