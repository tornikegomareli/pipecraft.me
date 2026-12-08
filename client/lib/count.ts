// Counts the visits and where they come from, with PostHog: the EU project that tryairbridge.com counts in too.
// It sets no cookie and keeps nothing in the browser, so the site needs no consent banner. The cost is that a
// person who comes twice counts twice. It sends when a page is shown and when it is left, and nothing else:
// no clicks, no recording of the screen, no speed numbers.
// It talks to this site's own address, /relay (server/relay.ts), because many developers block the addresses of
// PostHog. Only the live site counts: a local build does not.
const TOKEN = "phc_AdZjrPo72zRkNB8WKs6oLAnCYtjE5SLyHk3y6cqYPLbf";

if (location.hostname === "tornikegomareli.com") {
  const start = async () => {
    const { default: posthog } = await import("posthog-js");
    posthog.init(TOKEN, {
      api_host: "/relay",
      ui_host: "https://eu.posthog.com",
      // From 2025-05-24 on, a change of the address in the router counts as a page view too
      defaults: "2026-08-30",
      persistence: "memory",
      autocapture: false,
      disable_session_recording: true,
      disable_surveys: true,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_exceptions: false,
      capture_performance: false,
    });
  };
  // After the page has shown: the count must not slow the first picture
  if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 3000 });
  else setTimeout(start, 1200);
}
