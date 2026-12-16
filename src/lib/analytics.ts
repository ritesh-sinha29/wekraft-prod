import { track } from "@vercel/analytics";

export type ConversionEvent =
  | "signup_started"
  | "onboarding_completed"
  | "extension_install_clicked";

/**
 * Dispatches conversion events to both Vercel Analytics and Google Analytics 4 (when configured).
 */
export function trackConversion(
  event: ConversionEvent,
  props?: Record<string, string>
) {
  try {
    track(event, props);
  } catch {
    // Ignore analytics errors so user flows never break
  }

  if (typeof window !== "undefined") {
    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === "function") {
      gtag("event", event, props ?? {});
    }
  }
}
