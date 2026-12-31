export const SUPPORT_EMAIL = "support@bjj-us.com"
// The public phone line (user, 2026-12-30), shown and dialled.
export const SUPPORT_PHONE = "(984) 369-5010"
export const SUPPORT_PHONE_TEL = "+19843695010"

export type SendResult = "sent" | "tooMany" | "failed"

// The live page always talks to the live backend; a local copy to a local one.
export function apiBase() {
  return ["localhost", "127.0.0.1"].includes(window.location.hostname)
    ? "http://127.0.0.1:8001"
    : "https://api.bjj-us.com"
}

// "sent" only when the backend answers that the email went out.
export async function sendForm(path: string, body: object): Promise<SendResult> {
  const timeout = new AbortController()
  const timer = window.setTimeout(() => timeout.abort(), 25_000)
  try {
    const response = await fetch(`${apiBase()}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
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

// The same check as the backend (JJ APP src/site_form.py): one plain address.
const EMAIL = /^[^\s@,;:<>()"\\]+@[^\s@,;:<>()"\\]+\.[^\s@,;:<>()"\\]+$/

export function isEmail(value: string) {
  return value.length <= 254 && EMAIL.test(value)
}
