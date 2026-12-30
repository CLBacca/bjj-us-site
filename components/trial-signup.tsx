"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { HiddenField } from "@/components/hidden-field"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, CheckCircle2, Copy, Loader2 } from "lucide-react"
import { APP_STORE_URL } from "@/lib/app-store"
import { DEMO_URL } from "@/lib/demo"
import { isEmail, SUPPORT_EMAIL, type SendResult } from "@/lib/site-form"
import { type Lang } from "@/lib/i18n"
import { countEvent } from "@/lib/site-stats"
import {
  STUDENT_RANGES,
  copyText,
  mailtoLink,
  sendTrialRequest,
  type TrialRequest,
} from "@/lib/trial-request"
import { TRIAL_TEXT } from "@/lib/trial-text"

export function TrialSignup({ lang = "en" }: { lang?: Lang }) {
  const text = TRIAL_TEXT[lang]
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
    language: lang,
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
      setFormError(text.missing)
      return
    }

    if (!isEmail(request.email)) {
      setFormError(text.badEmail)
      return
    }

    setFormError(null)
    setSending(true)
    const answer = await sendTrialRequest(request)
    if (answer === "sent") countEvent("TRIAL")
    setResult(answer)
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
              {text.eyebrow}
            </p>
            <h2 className="font-[family-name:var(--font-display)] mt-3 text-balance text-3xl font-bold tracking-tight text-white">
              {text.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {text.intro}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {text.demoFirst}
            </p>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex h-10 items-center rounded-lg border border-white/15 px-5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
            >
              {text.demo}
            </a>
          </div>

          <div className="mt-8 space-y-2 border-t border-white/10 pt-6 text-xs text-zinc-400">
            <div>
              {text.app[0]}
              <a
                href={APP_STORE_URL}
                className="text-zinc-200 underline-offset-4 hover:underline"
              >
                {text.app[1]}
              </a>
              {text.app[2]}
            </div>
            <div>
              {text.pricing}{" "}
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
                  {text.doneTitle}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {text.done[0]}
                <span className="font-medium [overflow-wrap:anywhere] text-white">{request.email}</span>
                {text.done[1]}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <Button asChild size="sm">
                  <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                    {text.demo}
                  </a>
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => setResult(null)}>
                  {text.change}
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <HiddenField id="trial-extra" value={extra} onChange={setExtra} />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="academy-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    {text.academy}
                  </label>
                  <input
                    id="academy-name"
                    type="text"
                    autoComplete="organization"
                    maxLength={120}
                    value={academyName}
                    onChange={(e) => setAcademyName(e.target.value)}
                    placeholder={text.academyHint}
                    className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#E63946] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="owner-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    {text.owner}
                  </label>
                  <input
                    id="owner-name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder={text.ownerHint}
                    className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#E63946] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="work-email"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  {text.email}
                </label>
                <input
                  id="work-email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={text.emailHint}
                  className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#E63946] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="student-count"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  {text.students}
                </label>
                <select
                  id="student-count"
                  value={students}
                  onChange={(e) => setStudents(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white focus:border-[#E63946] focus:outline-none"
                >
                  {STUDENT_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range === "141 or more" ? text.orMore : range}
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
                    {result === "tooMany" ? text.tooMany : text.failed}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <Button asChild variant="outline" size="sm">
                      <a href={mailtoLink(request)}>{text.openEmail}</a>
                    </Button>
                    <Button type="button" variant="outline" size="sm" onClick={copyDetails}>
                      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                      {copied ? text.copied : text.copy}
                    </Button>
                  </div>
                  <p className="mt-3 text-xs text-zinc-400">{text.sendTo} {SUPPORT_EMAIL}.</p>
                </div>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={sending}>
                {sending ? text.sending : text.submit}
                {sending ? (
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                )}
              </Button>
              <p className="text-xs text-zinc-400">
                {text.note}{" "}
                <a href="/privacy/#this-website" className="text-zinc-200 underline-offset-4 hover:underline">
                  {text.privacy}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
