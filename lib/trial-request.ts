import type { Lang } from "@/lib/i18n"
import { sendForm, SUPPORT_EMAIL } from "@/lib/site-form"
import { TRIAL_DAYS } from "@/lib/trial"

// The gym's size, so we know what to set up. The site shows no prices.
// The backend accepts exactly these (JJ APP src/trial_request.py): change both,
// and put the backend live first.
export const STUDENT_RANGES = ["1–60", "61–140", "141 or more"] as const

export type TrialRequest = {
  academy: string
  owner: string
  email: string
  students: string
  // The page's language: our reply and the confirmation are in it.
  language: Lang
  // The hidden field: empty for people, filled in by simple bots.
  extra: string
}

export function sendTrialRequest(request: TrialRequest) {
  return sendForm("/public/trial-request", request)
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
