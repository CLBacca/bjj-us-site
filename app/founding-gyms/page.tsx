import type { Metadata } from "next"

import { pageMetadata } from "@/lib/page-metadata"
import { DEMO_URL } from "@/lib/demo"
import { SUPPORT_EMAIL } from "@/lib/site-form"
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

// The founding-gym offer, as the owner set it on 2027-01-01: the first 5 gyms,
// 6 months free, then the price of their current system, 0% BJJ-US fees, moved
// in by us, support while they stay. In return: a written opinion, short
// videos, their logo. Change a promise here only when the owner does.
// Members' dues say "coming soon" until Stripe Connect is on in production
// (see README, /bjj-membership-dues/).
const PATH = "founding-gyms/"
const DESCRIPTION =
  "The first 5 BJJ gyms on BJJ-US get 6 months free, then pay what they pay for their gym system today, with 0% BJJ-US fees and a full move-in done for them."

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Founding Gyms: 6 Months Free for the First 5 | BJJ-US",
  description: DESCRIPTION,
  ogTitle: "Be one of the first 5 gyms on BJJ-US",
})

const MAILTO =
  `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Founding gym")}` +
  `&body=${encodeURIComponent("Gym name:\nCity:\nActive students:\nGym system you use today:\n")}`

const OFFER = [
  {
    title: "6 months free",
    text: "Your first 6 months on BJJ-US cost nothing.",
  },
  {
    title: "Then the price you pay today",
    text: "You pay BJJ-US the same as you pay for your gym system now. That price stays locked as your gym grows.",
  },
  {
    title: "0% BJJ-US fees",
    text: "For as long as you stay. Shop, private lesson and event payments go straight to your own Stripe account. Only Stripe’s processing fees apply.",
  },
  {
    title: "We do the computer part",
    text: "We set everything up, bring over your members, belts and stripes, and put your logo and colors on the app.",
  },
  {
    title: "Support for as long as you stay",
    text: "Write to us or call us whenever you need help. It never costs extra.",
  },
]

const FAQS: FaqItem[] = [
  {
    question: "What will we pay after the 6 free months?",
    answer:
      "The same as you pay for your gym system today. We agree on the amount with you in writing before you start, and it stays the same as your gym grows.",
  },
  {
    question: "We don't use a gym system today. Can we still be a founding gym?",
    answer: "Yes. We agree on a price with you in writing before you start.",
  },
  {
    question: "Are there really no fees?",
    answer:
      "BJJ-US takes 0% of your shop, private lesson and event payments for as long as you stay. Stripe charges its own processing fees, which go to Stripe, not to us.",
  },
  {
    question: "Does the 0% include monthly memberships?",
    answer:
      "Yes. Automatic membership dues are coming soon, and founding gyms will pay 0% BJJ-US fees on them too. Until then, you can track cash, check and Zelle payments, and who is behind.",
  },
  {
    question: "Do we have to say good things about BJJ-US?",
    answer:
      "No. We ask for your honest opinion, good or bad, and the offer never depends on what you say. When we share it, we say that founding gyms get a special offer.",
  },
  {
    question: "Who will be in the videos?",
    answer:
      "Only people who agreed to be filmed. Anyone under 18 needs a parent's permission. You see each video before we share it.",
  },
]

const button = "inline-block rounded-lg px-6 py-3 text-sm font-semibold transition"

function Actions() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <a
        href={DEMO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${button} bg-[#E63946] text-white hover:bg-[#B42332]`}
      >
        Book a 30-minute call
      </a>
      <a href={MAILTO} className={`${button} border border-white/15 text-zinc-200 hover:border-white/30 hover:text-white`}>
        Email us
      </a>
    </div>
  )
}

export default function FoundingGymsPage() {
  return (
    <ContentPage
      crumb="Founding gyms"
      eyebrow="Founding gyms"
      title="Be one of our first 5 gyms"
      intro={
        <p>
          We&rsquo;re building BJJ-US with the gyms that use it. The first 5 get our best offer, and keep it for as long
          as they stay.
        </p>
      }
      jsonLd={[
        breadcrumbJsonLd("Founding gyms", PATH),
        webPageJsonLd({ name: "Founding Gyms", path: PATH, description: DESCRIPTION, dateModified: "2027-01-01" }),
        faqJsonLd(FAQS),
      ]}
      closing={
        <section className="mt-16 rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-white">Ask for one of the 5 places</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300">
            Tell us your gym&rsquo;s name, how many students you have and what system you use today. We&rsquo;ll show you
            the app and answer your questions.
          </p>
          <Actions />
          <p className="mt-5 text-xs text-zinc-400 [overflow-wrap:anywhere]">
            Or write to {SUPPORT_EMAIL}.
          </p>
        </section>
      }
    >
      <Actions />

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-white">What you get</h2>
        <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {OFFER.map(({ title, text }) => (
            <div key={title} className="grid gap-1.5 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="text-lg font-bold leading-snug text-white">{title}</dt>
              <dd className="text-[15px] leading-relaxed text-zinc-300">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className={prose}>
        <h2>What we ask in return</h2>
        <ul>
          <li>
            <strong>Your honest opinion, in writing.</strong> A few sentences about using BJJ-US. You approve the text
            before we share it.
          </li>
          <li>
            <strong>Some short videos.</strong> Filmed at your gym, on a day that suits you.
          </li>
          <li>
            <strong>Your logo on our website.</strong> We show your gym as one of our founding gyms.
          </li>
        </ul>
        <p>Changed your mind about a video, a quote or your logo? Ask us and we take it down.</p>

        <h2>How moving in works</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5">
          <li>
            <strong>We talk.</strong> You see the app, and we agree on the offer in writing.
          </li>
          <li>
            <strong>You send us your member list.</strong> An export from your current system or a spreadsheet works.
          </li>
          <li>
            <strong>We set up your gym.</strong> Members, belts, stripes, schedule, logo and colors. You check it.
          </li>
          <li>
            <strong>You invite your members.</strong> They download the app for free and see your gym&rsquo;s name and
            colors.
          </li>
        </ol>
      </div>

      <FaqSection items={FAQS} />

      <RelatedLinks
        links={[
          { href: "/video/", label: "See the app in one minute" },
          { href: "/branded-gym-app/", label: "Your brand in the app" },
          { href: "/bjj-gym-billing/", label: "Card payments" },
          { href: "/compare/", label: "Compare" },
        ]}
      />
    </ContentPage>
  )
}
