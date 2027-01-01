"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GoogleAnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.gtag !== "function") {
      return;
    }

    const cleanLocation = `${window.location.origin}${pathname}`;
    let cleanReferrer = "";
    if (document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        cleanReferrer = `${refUrl.origin}${refUrl.pathname}`;
      } catch {
        cleanReferrer = "";
      }
    }

    window.gtag("event", "page_view", {
      page_location: cleanLocation,
      page_path: pathname,
      ...(cleanReferrer ? { page_referrer: cleanReferrer } : {}),
    });
  }, [pathname]);

  return null;
}
