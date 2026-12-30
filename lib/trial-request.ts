import { TRIAL_DAYS } from "@/lib/trial"

export const SUPPORT_EMAIL = "support@bjj-us.com"

// The gym's size, so we know what to set up. The site shows no prices.
// The backend accepts exactly these (JJ APP src/trial_request.py): change both,
// and put the backend live first.
export const STUDENT_RANGES = ["1–60", "61–140", "141 or more"] as const

export type TrialRequest = {
  academy: string
  owner: string
  email: string
  students: string
  // The hidden field: empty for people, filled in by simple bots.
  extra: string
}

export type SendResult = "sent" | "tooMany" | "failed"

// The live page always talks to the live backend; a local copy to a local one.
function apiBase() {
  return ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://127.0.0.1:8001"
    : "https://api.bjj-us.com"
}

// "sent" only when the backend answers that our email went out.
export async function sendTrialRequest(request: TrialRequest): Promise<SendResult> {
  const timeout = new AbortController()
  const timer = window.setTimeout(() => timeout.abort(), 25_000)
  try {
    const response = await fetch(`${apiBase()}/public/trial-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal: timeout.signal,
    })
    if (response.ok) return "sent"
    return response.status === 429 ? "tooMany" : "failed"
  } catch {
    return "failed"
  } finally {
    window.clearTimeout(timer)
  }
}

const SUBJECT = `Set up my gym (${TRIAL_DAYS}-day trial)`

function details({ academy, owner, email, students }: TrialRequest) {
  return [
    `Academy: ${academy}`,
    `Head coach / owner: ${owner}`,
    `Email: ${email}`,
    `Active students: ${students}`,
  ].join("\n")
}

// If the form can't send: the same request as an email from the visitor's own
// email app, or as text to paste into webmail.
export function mailtoLink(request: TrialRequest) {
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(details(request))}`
}

export function copyText(request: TrialRequest) {
  return `To: ${SUPPORT_EMAIL}\nSubject: ${SUBJECT}\n\n${details(request)}`
}
