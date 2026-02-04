import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import AppointmentPage from "./pages/AppointmentPage";
import HearingLoss from "./pages/HearingLoss";
import HearingAidFAQ from "./pages/HearingAidFAQ";
import BestHearingAids from "./pages/BestHearingAids";
import HearingAidBrands from "./pages/HearingAidBrands";
import OTCHearingAids from "./pages/OTCHearingAids";
import Audiologist from "./pages/Audiologist";
import BlogSocialIsolation from "./pages/BlogSocialIsolation";
import BlogBalanceHearing from "./pages/BlogBalanceHearing";
import BlogPreventHearingLoss from "./pages/BlogPreventHearingLoss";
import BlogTinnitusMemory from "./pages/BlogTinnitusMemory";
import Donate from "./pages/Donate";
import Subscribe from "./pages/Subscribe";
import PageProbe from "./dev/PageProbe";

// ⬇️ NEW: Research pages
import Research from "./pages/Research";
import ResearchHearingRestoration from "./pages/ResearchHearingRestoration";
import ResearchGrants from "./pages/ResearchGrants";

// ---------- Theme ----------
const theme = {
  primary: "#0D3B66",
  primaryDark: "#0A2E50",
  teal: "rgba(42,157,143,0.85)",
  violet: "rgba(13,59,102,0.90)",
};

// ---------- Page animations ----------
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -8 },
};

const pageTransition = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };

function PageTransition({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  // Smooth scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <>
      {/* Skip link for accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] bg-white/90 text-black font-semibold px-4 py-2 rounded shadow hover:bg-white"
        style={{ outline: "2px solid #2A9D8F", outlineOffset: "2px" }}
      >
        Skip to main content
      </a>

      {/* Fixed Navbar with translucent gradient */}
      <div
        className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur"
        style={{
          background: `linear-gradient(90deg, ${theme.violet} 0%, ${theme.teal} 100%)`,
        }}
      >
        <Navbar />
      </div>

      {/* Animated background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute -top-24 right-[-10%] h-[60vmax] w-[60vmax] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(13,59,102,0.55) 0%, transparent 60%)",
          }}
          animate={{ y: [0, -10, 0], opacity: [0.28, 0.42, 0.28] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-[-20%] left-[-10%] h-[70vmax] w-[70vmax] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 60% 60%, rgba(42,157,143,0.45) 0%, transparent 65%)",
          }}
          animate={{ y: [0, 12, 0], opacity: [0.22, 0.38, 0.22] }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8,
          }}
        />
      </div>

      {/* Main */}
      <main id="main" className="pt-[80px] pb-[100px] min-h-screen">
        <div className="container-padded">
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              {/* Core routes */}
              <Route
                path="/"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              />
              <Route
                path="/about"
                element={
                  <PageTransition>
                    <About />
                  </PageTransition>
                }
              />
              <Route
                path="/services"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />

              {/* Service detail routes (currently point to Services until detail pages are added) */}
              <Route
                path="/services/hearing-testing"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />
              <Route
                path="/services/hearing-aid-fittings"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />
              <Route
                path="/services/hearing-aid-repair"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />
              <Route
                path="/services/tinnitus-relief"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />
              <Route
                path="/services/hearing-protection"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />
              <Route
                path="/services/earwax-management"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />

              {/* Contact & booking */}
              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <Contact />
                  </PageTransition>
                }
              />
              <Route
                path="/appointment"
                element={
                  <PageTransition>
                    <AppointmentPage />
                  </PageTransition>
                }
              />

              {/* Hearing education & hearing aids */}
              <Route
                path="/hearing-loss"
                element={
                  <PageTransition>
                    <HearingLoss />
                  </PageTransition>
                }
              />
              {/* keep legacy alias if you need it */}
              <Route
                path="/hearingLoss"
                element={
                  <PageTransition>
                    <HearingLoss />
                  </PageTransition>
                }
              />
              <Route
                path="/audiologist"
                element={
                  <PageTransition>
                    <Audiologist />
                  </PageTransition>
                }
              />
              <Route
                path="/hearing-aids"
                element={
                  <PageTransition>
                    <BestHearingAids />
                  </PageTransition>
                }
              />
              <Route
                path="/hearing-aids/brands"
                element={
                  <PageTransition>
                    <HearingAidBrands />
                  </PageTransition>
                }
              />
              <Route
                path="/hearing-aids/faq"
                element={
                  <PageTransition>
                    <HearingAidFAQ />
                  </PageTransition>
                }
              />
              <Route
                path="/hearing-aids/otc"
                element={
                  <PageTransition>
                    <OTCHearingAids />
                  </PageTransition>
                }
              />

              {/* Blog */}
              <Route
                path="/blog/social-isolation"
                element={
                  <PageTransition>
                    <BlogSocialIsolation />
                  </PageTransition>
                }
              />
              <Route
                path="/blog/balance-hearing"
                element={
                  <PageTransition>
                    <BlogBalanceHearing />
                  </PageTransition>
                }
              />
              <Route
                path="/blog/prevent-hearing-loss"
                element={
                  <PageTransition>
                    <BlogPreventHearingLoss />
                  </PageTransition>
                }
              />
              <Route
                path="/blog/tinnitus-memory"
                element={
                  <PageTransition>
                    <BlogTinnitusMemory />
                  </PageTransition>
                }
              />

              {/* ⬇️ NEW: Research hub + detail routes */}
              <Route
                path="/research"
                element={
                  <PageTransition>
                    <Research />
                  </PageTransition>
                }
              />
              <Route
                path="/research/hearing-restoration"
                element={
                  <PageTransition>
                    <ResearchHearingRestoration />
                  </PageTransition>
                }
              />
              <Route
                path="/research/grants"
                element={
                  <PageTransition>
                    <ResearchGrants />
                  </PageTransition>
                }
              />

              
              <Route
              path="/donate"
              element={
              <PageTransition>
              <Donate />
              </PageTransition>
        }
        />

        <Route
              path="/subscribe"
              element={
              <PageTransition>
              <Subscribe />
              </PageTransition>
        }
        />


              {/* Optional: 404 fallback
              <Route
                path="*"
                element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                }
              /> */}
            </Routes>
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </>
  );
}