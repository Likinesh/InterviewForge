import { useEffect, useCallback, useRef } from "react";
import { useLocation } from "react-router";
import { API_BASE_URL } from "../config/api";

/**
 * Client-side analytics hook
 * Tracks page views and provides event tracking function.
 * Sends data to the server's request logger (piggybacked on existing API).
 */
export const useAnalytics = () => {
  const location = useLocation();
  const lastPath = useRef("");

  // Track page views on route change
  useEffect(() => {
    if (location.pathname !== lastPath.current) {
      lastPath.current = location.pathname;

      // Log page view (fire-and-forget)
      try {
        fetch(`${API_BASE_URL}/api/health`, {
          method: "GET",
          credentials: "include",
          headers: {
            "X-Page-View": location.pathname,
          },
        }).catch(() => {
          // Silently fail — analytics should never break the app
        });
      } catch {
        // Silently fail
      }
    }
  }, [location.pathname]);

  // Track custom events
  const trackEvent = useCallback(
    (eventName, metadata = {}) => {
      if (typeof window !== "undefined") {
        // Store events in sessionStorage for debugging
        const events = JSON.parse(
          sessionStorage.getItem("analytics_events") || "[]",
        );
        events.push({
          event: eventName,
          page: location.pathname,
          timestamp: new Date().toISOString(),
          ...metadata,
        });

        // Keep only last 50 events
        if (events.length > 50) events.shift();
        sessionStorage.setItem("analytics_events", JSON.stringify(events));
      }
    },
    [location.pathname],
  );

  return { trackEvent };
};
