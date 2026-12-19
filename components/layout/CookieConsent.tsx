"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion/tokens";

const STORAGE_KEY = "meridian_cookie_consent_v1";

interface ConsentState {
  essential: true;
  analytics: boolean;
  decidedAt: string;
}

/**
 * Unobtrusive cookie consent banner.
 * No analytics scripts are loaded prior to explicit opt-in consent.
 */
export function CookieConsent() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const save = (analytics: boolean) => {
    const state: ConsentState = {
      essential: true,
      analytics,
      decidedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent("meridian:consent", { detail: state }));
    } catch {
      // Ignore storage errors gracefully
    }
    setVisible(false);
    setShowPrefs(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="region"
          aria-label="Cookie preferences"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.35, ease: MOTION_EASE }}
          className="fixed bottom-16 sm:bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-[360px] z-40 glass-panel-strong rounded-[18px] p-3.5 sm:p-4"
        >
          <p className="text-[13px] font-medium text-[#0B1730] mb-1">
            Privacy & cookie preferences
          </p>
          <p className="text-[12.5px] leading-relaxed text-[#4A5668]">
            Essential storage keeps site preferences working. No analytics are
            loaded unless you consent. See our{" "}
            <Link
              href="/privacy-policy"
              className="underline decoration-[#A9B4C2] underline-offset-2 hover:text-[#0B1730]"
            >
              Privacy Policy
            </Link>
            .
          </p>

          {showPrefs && (
            <div className="mt-3 pt-3 border-t border-[#E2E6EC] space-y-2.5 text-[12.5px]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-[#0B1730]">Essential</p>
                  <p className="text-[#4A5668] text-[11.5px]">Always active for core site operation</p>
                </div>
                <span className="rounded-full bg-[#EEF1F5] px-2.5 py-0.5 text-[11px] font-medium text-[#3C5068]">
                  Required
                </span>
              </div>
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <p className="font-medium text-[#0B1730]">Analytics (optional)</p>
                  <p className="text-[#4A5668] text-[11.5px]">Aggregated site usage once enabled</p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#0B1730] rounded"
                />
              </label>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => save(showPrefs ? analyticsEnabled : true)}
              className="rounded-full bg-[#0B1730] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#17284A] cursor-pointer"
            >
              {showPrefs ? "Save preferences" : "Accept"}
            </button>
            <button
              type="button"
              onClick={() => save(false)}
              className="rounded-full border border-[#E2E6EC] bg-white px-4 py-1.5 text-xs font-medium text-[#0B1730] transition-colors hover:bg-[#EEF1F5] cursor-pointer"
            >
              Reject
            </button>
            {!showPrefs && (
              <button
                type="button"
                onClick={() => setShowPrefs(true)}
                className="px-2 py-1.5 text-xs font-medium text-[#4A5668] hover:text-[#0B1730] cursor-pointer"
              >
                Preferences
              </button>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
