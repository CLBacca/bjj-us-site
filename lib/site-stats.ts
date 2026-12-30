import { apiBase } from "@/lib/site-form"

// Visits, counted by our own backend (JJ APP src/site_stats.py): it adds one to
// a daily total. No cookie, nothing kept in the browser, no visitor id. The
// numbers are on admin.bjj-us.com, in the BJJ-US area.
export type SiteEvent =
  | "VIEW"
  | "TRIAL"
  | "DEMO"
  | "APP_STORE"
  | "WAIVER_DOWNLOAD"
  | "WAIVER_COPY"
  | "WAIVER_EMAIL"

export function countEvent(event: SiteEvent, source = "") {
  if (navigator.webdriver) return
  // keepalive: still sent when the click leaves the page. Never in the way of
  // anything: a count that fails is just not counted.
  fetch(`${apiBase()}/public/site-events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ page: window.location.pathname, event, source }),
    credentials: "omit",
    keepalive: true,
  }).catch(() => {})
}

// Where this visit came from: a link's own ?utm_source, else the site it was
// on (its name only, not the page), else "direct". Empty when it isn't a new
// visit: from another of our pages, a reload, or the back button.
export function visitSource(): string {
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
  if (navigation && navigation.type !== "navigate") return ""
  let from = ""
  try {
    from = document.referrer ? new URL(document.referrer).hostname : ""
  } catch {
    // Not a web address: treat it as none.
  }
  if (from === window.location.hostname) return ""
  const tagged = new URLSearchParams(window.location.search).get("utm_source")
  return (tagged || from || "direct").slice(0, 253)
}
