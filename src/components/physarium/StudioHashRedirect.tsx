"use client";

import { useEffect } from "react";
import { PHY_STUDIO } from "@/data/physarium/meta";

/**
 * The studio used to live at /physarium, and its share links and preset links
 * carry their settings in the hash (#s=…, #<preset>). The overview took that
 * URL, so a hash that names nothing on this page is sent on to the studio.
 */
export function StudioHashRedirect() {
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h && !document.getElementById(decodeURIComponent(h))) window.location.replace(`${PHY_STUDIO}#${h}`);
  }, []);
  return null;
}
