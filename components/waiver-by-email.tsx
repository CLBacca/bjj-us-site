"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { CheckCircle2, Loader2, Mail } from "lucide-react"

import { HiddenField } from "@/components/hidden-field"
import { Button } from "@/components/ui/button"
import { countEvent } from "@/lib/site-stats"
import { isEmail, sendForm, SUPPORT_EMAIL, type SendResult } from "@/lib/site-form"

// The tips are marketing: they go out only with our postal address in them
// (MARKETING_ADDRESS on the backend). Set that first, then
// NEXT_PUBLIC_WAIVER_TIPS=1 in .github/workflows/deploy.yml to show the box.
const TIPS_ON = process.env.NEXT_PUBLIC_WAIVER_TIPS === "1"

// Optional, next to the open download: the same Word file by email, with a
// setup checklist (JJ APP src/waiver_kit.py).
export function WaiverByEmail() {
  const [email, setEmail] = useState("")
  const [tips, setTips] = useState(false)
  const [extra, setExtra] = useState("")
  const [invalid, setInvalid] = useState(false)
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<SendResult | null>(null)
  const done = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (result === "sent") done.current?.focus()
  }, [result])

  const address = email.trim()

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    setResult(null)
    if (!isEmail(address)) {
      setInvalid(true)
      return
    }
    setInvalid(false)
    setSending(true)
    const answer = await sendForm("/public/free-waiver", { email: address, tips, extra })
    if (answer === "sent") countEvent("WAIVER_EMAIL")
    setResult(answer)
    setSending(false)
  }

  if (result === "sent") {
    return (
      <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:p-6">
        <p
          ref={done}
          tabIndex={-1}
          className="flex items-center gap-2.5 text-base font-semibold text-white outline-none"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
          It&rsquo;s on its way
        </p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          We sent the Word file and the checklist to{" "}
          <span className="font-medium [overflow-wrap:anywhere] text-white">{address}</span>. If you don&rsquo;t see it in a few minutes, check your spam folder.
        </p>
        <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => setResult(null)}>
          Wrong email? Change it
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-labelledby="waiver-email-title"
      className="mt-5 rounded-2xl border border-white/10 bg-[#18181B] p-5 sm:p-6"
    >
      <HiddenField id="waiver-extra" value={extra} onChange={setExtra} />
      <p id="waiver-email-title" className="flex items-center gap-2.5 text-base font-semibold text-white">
        <Mail className="h-5 w-5 shrink-0 text-[#E63946]" aria-hidden="true" />
        Or get it by email, with a setup checklist
      </p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
        The same Word file, plus seven steps to get your waiver ready and signed.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="waiver-email" className="sr-only">
          Your email
        </label>
        <input
          id="waiver-email"
          type="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="coach@youracademy.com"
          aria-invalid={invalid}
          aria-describedby={invalid ? "waiver-email-error" : undefined}
          className="h-10 w-full min-w-0 rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-base text-white placeholder:text-zinc-500 focus:border-[#E63946] focus:outline-none sm:text-sm"
        />
        <Button type="submit" disabled={sending} className="shrink-0">
          {sending && <Loader2 className="animate-spin" aria-hidden="true" />}
          {sending ? "Sending…" : "Email it to me"}
        </Button>
      </div>
      {TIPS_ON && (
        <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-sm leading-relaxed text-zinc-300">
          <input
            type="checkbox"
            checked={tips}
            onChange={(e) => setTips(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#E63946]"
          />
          <span>Also send me three short waiver tips over the next two weeks. I can stop them any time.</span>
        </label>
      )}
      {invalid && (
        <p id="waiver-email-error" role="alert" className="mt-3 text-sm font-medium text-[#E63946]">
          Please enter a valid email address.
        </p>
      )}
      {(result === "failed" || result === "tooMany") && (
        <p role="alert" className="mt-3 text-sm leading-relaxed text-amber-200">
          {result === "tooMany"
            ? "We’ve had several requests from your connection. "
            : "We couldn’t send the email. "}
          You can still download the Word file above, or write to {SUPPORT_EMAIL}.
        </p>
      )}
      <p className="mt-3 text-xs text-zinc-400">
        {TIPS_ON
          ? "We only send what you ask for. "
          : "We use your email to send you this, not to add you to a mailing list. "}
        <a href="/privacy/#this-website" className="text-zinc-200 underline-offset-4 hover:underline">
          Privacy
        </a>
      </p>
    </form>
  )
}
