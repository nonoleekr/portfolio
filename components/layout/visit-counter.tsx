"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

import { goatcounterUrl } from "@/lib/seo";

declare global {
  interface Window {
    goatcounter?: { count?: (vars?: { path?: string; title?: string; referrer?: string }) => void };
  }
}

/**
 * Counts visits with GoatCounter, without cookies. Its script counts the page someone lands on and ignores localhost.
 * Moving between pages doesn't reload the site, so those views are counted here.
 */
export function VisitCounter() {
  const pathname = usePathname();
  const counted = useRef(pathname);

  useEffect(() => {
    if (counted.current === pathname) return;
    counted.current = pathname;
    // Until the script has loaded there is no count(), and it will count the current page itself once it has.
    // document.referrer still names the site that led to the first page, so it is left out here.
    window.goatcounter?.count?.({ path: window.location.pathname, referrer: "" });
  }, [pathname]);

  return <Script src="https://gc.zgo.at/count.js" data-goatcounter={goatcounterUrl} strategy="afterInteractive" />;
}
