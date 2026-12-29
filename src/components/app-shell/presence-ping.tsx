"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

/** How often an open page tells the platform "I'm still here". */
const EVERY_MS = 5 * 60 * 1000;

/**
 * Marks that the user is on the platform (for the admin's "last on the
 * platform"). Runs while the tab is visible — so a teacher who keeps one
 * lesson open all week is still counted every day. Renders nothing; the
 * database ignores calls closer than 5 minutes apart.
 */
export function PresencePing() {
  useEffect(() => {
    const supabase = createClient();
    let last = 0;
    const ping = () => {
      if (document.visibilityState !== "visible") return;
      const now = Date.now();
      if (now - last < EVERY_MS) return;
      last = now;
      void supabase.rpc("touch_last_seen").then(() => undefined, () => undefined);
    };
    ping();
    const timer = window.setInterval(ping, EVERY_MS);
    document.addEventListener("visibilitychange", ping);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", ping);
    };
  }, []);
  return null;
}
