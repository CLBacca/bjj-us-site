"use client"

import { useState } from "react"
import { Check, Copy, Download } from "lucide-react"

import { countEvent } from "@/lib/site-stats"
import { WaiverByEmail } from "@/components/waiver-by-email"
import {
  GUARDIAN_LINES,
  HEALTH_DECLARATION,
  MINOR_PARAGRAPHS,
  MINOR_TITLE,
  PARTICIPANT_LINES,
  WAIVER_PARAGRAPHS,
  WAIVER_TITLE,
  waiverAsText,
} from "@/lib/sample-waiver"

// The [BRACKETS] a gym fills in, marked so none is missed.
function Blanks({ text }: { text: string }) {
  return text.split(/(\[[A-Z ]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <mark key={i} className="rounded bg-amber-200 px-1 text-zinc-900">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

function SignatureLines({ names }: { names: string[] }) {
  return (
    <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {names.map((name) => (
        <p key={name} className="border-t border-zinc-400 pt-1.5 text-xs text-zinc-600">
          {name}
        </p>
      ))}
    </div>
  )
}

// The free sample waiver: the whole text on the page, to copy or download.
export function SampleWaiver() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(waiverAsText())
      setStatus("copied")
      countEvent("WAIVER_COPY")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="/assets/bjj-waiver-template.docx"
          download="BJJ waiver template.docx"
          className="inline-flex items-center gap-2 rounded-lg bg-[#E63946] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B42332]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download for Word
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
        >
          {status === "copied" ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          {status === "copied" ? "Copied" : "Copy the text"}
        </button>
        <span role="status" className="text-xs text-zinc-400">
          {status === "failed" ? "Couldn’t copy. Use the Word file instead." : ""}
        </span>
      </div>

      <WaiverByEmail />

      <div
        role="region"
        aria-label="Sample BJJ waiver, full text"
        tabIndex={0}
        className="mt-5 max-h-[34rem] overflow-y-auto rounded-2xl bg-zinc-50 px-6 py-8 text-[13px] leading-relaxed text-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] sm:px-10"
      >
        <h3 className="text-center text-base font-bold text-zinc-900">{WAIVER_TITLE}</h3>
        {WAIVER_PARAGRAPHS.map((text) => (
          <p key={text} className="mt-4">
            <Blanks text={text} />
          </p>
        ))}
        <p className="mt-4">
          <strong className="text-zinc-900">HEALTH DECLARATION:</strong> {HEALTH_DECLARATION}
        </p>
        <SignatureLines names={PARTICIPANT_LINES} />

        <h3 className="mt-12 text-center text-base font-bold text-zinc-900">{MINOR_TITLE}</h3>
        {MINOR_PARAGRAPHS.map((text) => (
          <p key={text} className="mt-4">
            <Blanks text={text} />
          </p>
        ))}
        <SignatureLines names={GUARDIAN_LINES} />
      </div>
    </div>
  )
}
