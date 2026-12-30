"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, CheckCircle2, Copy, Loader2 } from "lucide-react"
import { APP_STORE_URL } from "@/lib/app-store"
import { DEMO_URL } from "@/lib/demo"
import { TRIAL_DAYS } from "@/lib/trial"
import {
  STUDENT_RANGES,
  SUPPORT_EMAIL,
  copyText,
  mailtoLink,
  sendTrialRequest,
  type SendResult,
  type TrialRequest,
} from "@/lib/trial-request"

export function TrialSignup() {
  const [academyName, setAcademyName] = useState("")
  const [ownerName, setOwnerName] = useState("")
  const [email, setEmail] = useState("")
  const [students, setStudents] = useState<string>(STUDENT_RANGES[0])
  const [extra, setExtra] = useState("")
  const [formError, setFormError] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<SendResult | null>(null)
  const [copied, setCopied] = useState(false)
  const doneHeading = useRef<HTMLHeadingElement>(null)

  // The form is replaced by the "Got it" message: move there, so keyboard and
  // screen reader users aren't left on a button that's gone.
  useEffect(() => {
    if (result === "sent") doneHeading.current?.focus()
  }, [result])

  const request: TrialRequest = {
    academy: academyName.trim(),
    owner: ownerName.trim(),
    email: email.trim(),
    students,
    extra,
  }

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(copyText(request))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard unavailable
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    setResult(null)

    if (!request.academy || !request.owner || !request.email) {
      setFormError("Please complete your academy name, coach name, and work email.")
      return
    }

    const emailRegex = /^[^\s@,;:<>()"\\]+@[^\s@,;:<>()"\\]+\.[^\s@,;:<>()"\\]+$/
    if (!emailRegex.test(request.email)) {
      setFormError("Please enter a valid work email address.")
      return
    }

    setFormError(null)
    setSending(true)
    setResult(await sendTrialRequest(request))
    setSending(false)
  }

  return (
    <section
      id="trial-signup"
      className="mx-auto max-w-6xl border-t border-white/10 px-6 py-24"
    >
      <div className="grid grid-cols-1 gap-12 rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-12 lg:grid-cols-2">
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-[#E63946]">
              {TRIAL_DAYS}-day free trial
            </p>
            <h2 className="font-[family-name:var(--font-display)] mt-3 text-balance text-3xl font-bold tracking-tight text-white">
              Let&rsquo;s set up your gym
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              Send us your gym&rsquo;s name, logo, brand color and the owner&rsquo;s email. We create your gym the same day, the owner adds the schedule and plans, and members join with their invite codes. A member list is optional; we can invite everyone in bulk.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              Prefer to see it first? Book a 30-minute demo.
            </p>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex h-10 items-center rounded-lg border border-white/15 px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
            >
              Book a Demo
            </a>
          </div>

          <div className="mt-8 space-y-2 border-t border-white/10 pt-6 text-xs text-zinc-400">
            <div>
              Members always{" "}
              <a
                href={APP_STORE_URL}
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                download the app
              </a>{" "}
              for free.
            </div>
            <div>
              Pricing or questions?{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div>
          {result === "sent" ? (
            <div className="flex h-full flex-col justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-7">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <h3
                  ref={doneHeading}
                  tabIndex={-1}
                  className="font-[family-name:var(--font-display)] text-lg font-bold text-white outline-none"
                >
                  Got it. We have your request
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                We&rsquo;ll write to{" "}
                <span className="font-medium break-all text-white">{request.email}</span>, usually the same day. A confirmation email is on its way; if you don&rsquo;t see it, check your spam folder.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <Button asChild size="sm">
                  <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                    Book a Demo
                  </a>
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => setResult(null)}>
                  Wrong email? Change it
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Off screen, skipped by keyboards and screen readers: only bots fill it in. */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="trial-extra">Leave this empty</label>
                <input
                  id="trial-extra"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={extra}
                  onChange={(e) => setExtra(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="academy-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Academy Name
                  </label>
                  <input
                    id="academy-name"
                    type="text"
                    autoComplete="organization"
                    maxLength={120}
                    value={academyName}
                    onChange={(e) => setAcademyName(e.target.value)}
                    placeholder="Your academy's name"
                    className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#E63946] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="owner-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Head Coach / Owner
                  </label>
                  <input
                    id="owner-name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Your full name"
                    className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#E63946] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="work-email"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Work Email
                </label>
                <input
                  id="work-email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="coach@youracademy.com"
                  className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#E63946] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-count"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Active Students
                </label>
                <select
                  id="student-count"
                  value={students}
                  onChange={(e) => setStudents(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white focus:border-[#E63946] focus:outline-none"
                >
                  {STUDENT_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#E63946]">
                  {formError}
                </p>
              )}

              {(result === "failed" || result === "tooMany") && (
                <div role="alert" className="rounded-lg border border-amber-500/40 bg-amber-500/5 p-4 text-sm leading-relaxed text-zinc-300">
                  <p>
                    {result === "tooMany"
                      ? "We’ve had several requests from your connection. Please email us instead:"
                      : "We couldn’t send your request. Please try again, or email us instead:"}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <Button asChild variant="outline" size="sm">
                      <a href={mailtoLink(request)}>Open my email app</a>
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={copyDetails}>
                      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                      {copied ? "Copied" : "Copy the details"}
                    </Button>
                  </div>
                  <p className="mt-3 text-xs text-zinc-400">Send it to {SUPPORT_EMAIL}.</p>
                </div>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={sending}>
                {sending ? "Sending…" : "Set Up My Gym"}
                {sending ? (
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                )}
              </Button>
              <p className="text-xs text-zinc-400">
                We use these details only to answer you and set up your gym.{" "}
                <a href="/privacy/#this-website" className="text-zinc-200 underline-offset-4 hover:underline">
                  Privacy
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
