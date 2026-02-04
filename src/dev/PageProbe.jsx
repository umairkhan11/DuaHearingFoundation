import React, { useMemo, useState } from "react";
import ErrorBoundary from "./ErrorBoundary";

// ---- IMPORT ALL PAGES (your file names from the screenshot) ----
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";           // make sure file is Services.jsx (NOT .isx)
import Contact from "../pages/Contact";
import AppointmentPage from "../pages/AppointmentPage";
import HearingLoss from "../pages/HearingLoss";
import HearingAidFAQ from "../pages/HearingAidFAQ";
import BestHearingAids from "../pages/BestHearingAids";
import HearingAidBrands from "../pages/HearingAidBrands";
import OTCHearingAids from "../pages/OTCHearingAids";
import Audiologist from "../pages/Audiologist";
import BlogSocialIsolation from "../pages/BlogSocialIsolation";
import BlogBalanceHearing from "../pages/BlogBalanceHearing";
import BlogPreventHearingLoss from "../pages/BlogPreventHearingLoss";
import BlogTinnitusMemory from "../pages/BlogTinnitusMemory";

// ---- REGISTER THEM HERE ----
const ALL_PAGES = [
  { name: "Home", Component: Home },
  { name: "About", Component: About },
  { name: "Services", Component: Services },
  { name: "Contact", Component: Contact },
  { name: "AppointmentPage", Component: AppointmentPage },
  { name: "HearingLoss", Component: HearingLoss },
  { name: "HearingAidFAQ", Component: HearingAidFAQ },
  { name: "BestHearingAids", Component: BestHearingAids },
  { name: "HearingAidBrands", Component: HearingAidBrands },
  { name: "OTCHearingAids", Component: OTCHearingAids },
  { name: "Audiologist", Component: Audiologist },
  { name: "BlogSocialIsolation", Component: BlogSocialIsolation },
  { name: "BlogBalanceHearing", Component: BlogBalanceHearing },
  { name: "BlogPreventHearingLoss", Component: BlogPreventHearingLoss },
  { name: "BlogTinnitusMemory", Component: BlogTinnitusMemory },
];

export default function PageProbe() {
  const [results, setResults] = useState(() =>
    Object.fromEntries(ALL_PAGES.map(p => [p.name, { status: "PENDING", error: null }]))
  );
  const [current, setCurrent] = useState(0);

  const updateResult = (name, status, error) => {
    setResults(prev => ({ ...prev, [name]: { status, error } }));
  };

  const visiblePage = useMemo(() => ALL_PAGES[current], [current]);

  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ marginBottom: 8 }}>Page Probe</h1>
      <p style={{ marginTop: 0, color: "#475569" }}>
        This tool mounts each page in an isolated error boundary. Failures are
        shown below without crashing the whole app.
      </p>

      {/* --- SUMMARY TABLE --- */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: 8,
        alignItems: "center",
        margin: "12px 0 16px",
        maxWidth: 720
      }}>
        {ALL_PAGES.map(({ name, Component }) => {
          const r = results[name];
          const color =
            r.status === "PASS" ? "#065f46" :
            r.status === "FAIL" ? "#991b1b" :
            "#92400e";
          const badgeBg =
            r.status === "PASS" ? "#ECFDF5" :
            r.status === "FAIL" ? "#FEF2F2" :
            "#FFFBEB";

        return (
          <React.Fragment key={name}>
            <div style={{
              padding: "10px 12px",
              border: "1px solid #E5E7EB",
              borderRadius: 8,
              background: "#fff"
            }}>
              <strong>{name}</strong>
              {r.status === "FAIL" && r.error ? (
                <div style={{
                  marginTop: 6,
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  color: "#7F1D1D",
                  fontSize: 12
                }}>
                  {String(r.error)}
                </div>
              ) : null}
            </div>
            <div style={{
              textAlign: "right",
              fontSize: 12,
              color,
              background: badgeBg,
              padding: "6px 10px",
              borderRadius: 999
            }}>
              {r.status}
            </div>
          </React.Fragment>
        )})}
      </div>

      {/* --- STEP THROUGH VISUAL RENDER --- */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
        <button
          onClick={() => setCurrent(c => Math.max(0, c - 1))}
          disabled={current === 0}
        >
          ◀ Prev
        </button>
        <div style={{ fontWeight: 600 }}>
          {current + 1}/{ALL_PAGES.length} — {visiblePage.name}
        </div>
        <button
          onClick={() => setCurrent(c => Math.min(ALL_PAGES.length - 1, c + 1))}
          disabled={current === ALL_PAGES.length - 1}
        >
          Next ▶
        </button>
      </div>

      {/* --- LIVE RENDER AREA (ONLY THE CURRENT PAGE IS VISIBLE) --- */}
      <div style={{ marginTop: 16, borderTop: "1px solid #E5E7EB", paddingTop: 16 }}>
        <ErrorBoundary
          name={`Visible: ${visiblePage.name}`}
          onError={(err) => updateResult(visiblePage.name, "FAIL", err)}
        >
          <div style={{ background: "#fff", borderRadius: 8, padding: 12 }}>
            <visiblePage.Component />
          </div>
          {/* Mark as PASS only if no error thrown for the visible page */}
          {results[visiblePage.name]?.status !== "FAIL" &&
            updateResult(visiblePage.name, "PASS", null)}
        </ErrorBoundary>
      </div>

      {/* --- HIDDEN MOUNT OF ALL PAGES TO PRE-CHECK THEM (no layout impact) --- */}
      <div style={{ height: 0, overflow: "hidden" }} aria-hidden>
        {ALL_PAGES.map(({ name, Component }) => (
          <ErrorBoundary
            key={`precheck-${name}`}
            name={`Precheck: ${name}`}
            onError={(err) => updateResult(name, "FAIL", err)}
          >
            {/* If a page throws here, its boundary will record FAIL but the app keeps running */}
            <Component />
            {/* If it didn’t throw, mark as PASS (unless already FAIL) */}
            {results[name]?.status !== "FAIL" &&
              updateResult(name, "PASS", null)}
          </ErrorBoundary>
        ))}
      </div>
    </div>
  );
}