import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, CheckCircle2, XCircle } from "lucide-react";
import API from "../api";

/**
 * Dua Hearing Foundation — API Health Check
 * 1) Paraphrased copy (ops-focused, clear)
 * 2) Violet/Teal palette via Tailwind brand tokens + CSS variables
 * 3) Subtle animations and hover/focus styles
 * 4) Fully responsive
 */
export default function APITest() {
  const [testResult, setTestResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const testAPI = async () => {
    setIsLoading(true);
    setTestResult(null);

    try {
      // Diagnostics in console
      console.log("Testing API connection…");
      console.log("API Base URL:", API?.baseURL);

      const health = await API.healthCheck();

      setTestResult({
        success: true,
        message: "API connection verified. Service is healthy.",
        data: health,
      });
    } catch (error) {
      console.error("API test failed:", error);
      setTestResult({
        success: false,
        message:
          `We couldn’t reach the API. Confirm the server is running and the base URL is correct.\n\nDetails: ${
            error?.message || "Unknown error"
          }`,
        error,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fadeUp = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  };

  const resultClasses = testResult?.success
    ? "border-teal-400/60 bg-teal-500/10 text-teal-100"
    : "border-red-400/60 bg-red-500/10 text-red-100";

  return (
    <section className="py-12 sm:py-16 bg-brand-gradient">
      <div className="container-padded">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur p-6 sm:p-8 shadow-soft"
        >
          {/* Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                API Health Check
              </h1>
              <p className="text-slate-300 mt-2 max-w-[60ch]">
                Run a quick connectivity test to validate your backend
                availability and confirm the client can reach it.
              </p>
            </div>
            <div className="text-xs sm:text-sm text-slate-400">
              <span className="inline-block">
                Base URL:{" "}
                <span className="text-slate-200 font-mono">
                  {API?.baseURL || "N/A"}
                </span>
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={testAPI}
              disabled={isLoading}
              className={`btn-brand focus-ring ${isLoading ? "opacity-90 cursor-not-allowed" : ""}`}
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <Activity className="h-4 w-4 animate-spin" />
                  Testing…
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Test API Connection
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setTestResult(null)}
              className="btn-outline-brand focus-ring"
            >
              Clear Result
            </button>
          </div>

          {/* Result */}
          {testResult && (
            <div
              className={`mt-6 rounded-xl border ${resultClasses}`}
              role="status"
              aria-live="polite"
            >
              <div className="flex items-start gap-3 p-4 sm:p-5">
                <div className="mt-0.5">
                  {testResult.success ? (
                    <CheckCircle2 className="h-5 w-5 text-teal-300" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-300" />
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="font-semibold text-white mb-1">
                    {testResult.success ? "Connection Verified" : "Connection Failed"}
                  </h2>
                  <p className="text-sm whitespace-pre-line">
                    {testResult.message}
                  </p>

                  {/* Data payload preview */}
                  {testResult.data && (
                    <div className="mt-3 rounded-md bg-slate-800/80 border border-white/10 overflow-auto">
                      <pre className="text-xs leading-relaxed p-3 text-slate-200">
                        {JSON.stringify(testResult.data, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Help text */}
          <p className="mt-5 text-xs sm:text-sm text-slate-400">
            If this test fails, make sure your server is running, the{" "}
            <span className="font-mono text-slate-200">baseURL</span> matches
            the deployed API, and your browser or device allows requests to that
            endpoint.
          </p>
        </motion.div>
      </div>
    </section>
  );
}