"use client";

import { useEffect } from "react";

export function InitialScrollReset() {
  useEffect(() => {
    if (document.documentElement.dataset.resetInitialScroll !== "true") return;

    delete document.documentElement.dataset.resetInitialScroll;
    const resetScroll = () => window.scrollTo(0, 0);

    resetScroll();
    const frame = window.requestAnimationFrame(resetScroll);
    const timer = window.setTimeout(resetScroll, 150);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
