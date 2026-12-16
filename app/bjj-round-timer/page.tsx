import type { Metadata } from "next"

import { pageMetadata } from "@/lib/page-metadata"
import { BjjRoundTimer } from "@/components/bjj-round-timer"
import {
  breadcrumbJsonLd,
  ContentPage,
  FaqSection,
  faqJsonLd,
  prose,
  RelatedLinks,
  webPageJsonLd,
  type FaqItem,
} from "@/components/content-page"

const PATH = "bjj-round-timer/"
const DESCRIPTION =
  "Free online BJJ round timer for sparring, positional rounds, IBJJF competition matches, Tabata, EMOM, and gym TVs—with start bells, color-coded warnings, and full-screen mode."

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Free BJJ Round Timer for Jiu-Jitsu Sparring & TVs | BJJ-US",
  description: DESCRIPTION,
  ogTitle: "Free Online BJJ Round Timer — BJJ-US",
})

const IBJJF_MATCH_TIMES = [
  { division: "Kids (4–12 years)", duration: "3–4 minutes", notes: "Varies by age bracket (4–9 yrs: 3 min; 10–12 yrs: 4 min)" },
  { division: "Teen (13–15 years)", duration: "4 minutes", notes: "All kids belt divisions" },
  { division: "Juvenile & Adult White Belt", duration: "5 minutes", notes: "Standard adult fundamentals & white belt matches" },
  { division: "Adult Blue Belt", duration: "6 minutes", notes: "Masters divisions run 5 minutes" },
  { division: "Adult Purple Belt", duration: "7 minutes", notes: "Masters divisions run 5 minutes" },
  { division: "Adult Brown Belt", duration: "8 minutes", notes: "Masters divisions run 5 minutes" },
  { division: "Adult Black Belt", duration: "10 minutes", notes: "Masters divisions run 5 minutes" },
]

const FAQS: FaqItem[] = [
  {
    question: "Is this BJJ round timer free to use on a gym TV?",
    answer:
      "Yes. Open bjj-us.com/bjj-round-timer/ on any browser, laptop, tablet, or smart TV, pick a preset, and tap TV Full Screen. No login, download, or account is required.",
  },
  {
    question: "How does the timer stay accurate during long sparring sessions?",
    answer:
      "The clock calculates time remaining against your device's wall clock rather than counting interval ticks, so rounds stay accurate even during long open-mat sessions.",
  },
  {
    question: "What round timer presets are included in the BJJ-US member app?",
    answer:
      "Inside the BJJ-US app's Train tab, members get these same built-in templates—Live Roll, Positional, Shark Tank, IBJJF belt durations, Tabata, EMOM, 30/30, drilling, and mobility—plus custom presets saved by their academy's staff.",
  },
  {
    question: "What do the phase colors mean?",
    answer:
      "Green means live work, amber signals the final 30 seconds of a round, crimson marks the final 10 seconds, and rose/red indicates rest between rounds—so athletes can read the clock from across the mat.",
  },
]

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "BJJ-US Online BJJ Round Timer",
  url: `https://bjj-us.com/${PATH}`,
  applicationCategory: "SportsApplication",
  operatingSystem: "Any (Web Browser)",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description: DESCRIPTION,
  publisher: { "@id": "https://bjj-us.com/#org" },
}

export default function RoundTimerPage() {
  return (
    <ContentPage
      wide
      crumb="BJJ Round Timer"
      eyebrow="Free mat tool"
      title="Free BJJ round timer"
      intro={
        <p>
          Run live rolls, positional sparring, shark tanks, IBJJF belt rounds, and Tabata or EMOM conditioning right from your browser or gym TV—with color-coded warnings, bell cues, and zero ads.
        </p>
      }
      jsonLd={[
        breadcrumbJsonLd("BJJ Round Timer", PATH),
        webPageJsonLd({
          name: "Free BJJ Round Timer for Jiu-Jitsu Sparring & TVs",
          path: PATH,
          description: DESCRIPTION,
          dateModified: "2026-12-16",
        }),
        webAppJsonLd,
        faqJsonLd(FAQS),
      ]}
      cta={{
        title: "Want this timer inside your gym's own branded app?",
        text: "BJJ-US puts the round timer, class schedules, confirmed check-ins, IBJJF-aligned belt tracking, technique videos, and zero-markup Stripe payments in one app branded for your academy.",
      }}
    >
      <BjjRoundTimer />

      <section aria-labelledby="ibjjf-times" className="mt-16 max-w-3xl">
        <div className={prose}>
          <h2 id="ibjjf-times">Standard IBJJF BJJ match durations</h2>
          <p>
            Use the competition presets above to train at real tournament pacing. Standard IBJJF adult and youth match lengths:
          </p>
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-[#18181B]">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-zinc-400">
              <tr className="border-b border-white/10">
                <th scope="col" className="px-5 py-3.5 font-semibold">Division</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">Match Length</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {IBJJF_MATCH_TIMES.map((row) => (
                <tr key={row.division}>
                  <th scope="row" className="px-5 py-3.5 font-semibold text-white">{row.division}</th>
                  <td className="px-5 py-3.5 font-[family-name:var(--font-mono)] text-xs text-zinc-200">{row.duration}</td>
                  <td className="px-5 py-3.5 text-zinc-400">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="max-w-3xl">
        <FaqSection items={FAQS} />

        <RelatedLinks
          links={[
            { href: "/branded-gym-app/", label: "Branded gym app" },
            { href: "/bjj-attendance-app/", label: "Attendance" },
            { href: "/bjj-belt-tracking/", label: "Belt tracking" },
            { href: "/bjj-gym-billing/", label: "Zero-markup payments" },
            { href: "/compare/", label: "Compare" },
            { href: "/", label: "Home" },
          ]}
        />
      </div>
    </ContentPage>
  )
}
