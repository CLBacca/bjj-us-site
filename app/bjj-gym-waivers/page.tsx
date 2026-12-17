import type { Metadata } from "next"

import { pageMetadata } from "@/lib/page-metadata"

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

const PATH = "bjj-gym-waivers/"
const DESCRIPTION =
  "Digital waivers for jiu-jitsu gyms: start from a template, members sign in the app, trial students sign online before class, and parents sign for kids."

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "BJJ Waiver Template & Online Waivers for Gyms | BJJ-US",
  description: DESCRIPTION,
  ogTitle: "BJJ-US: Waivers without the clipboard",
})

const FAQS: FaqItem[] = [
  {
    question: "What should a BJJ waiver include?",
    answer:
      "A US jiu-jitsu waiver typically covers a release of liability, the participant's acceptance of contact-sport risk, emergency medical care, parent or guardian consent for anyone under 18, a health and injury declaration, consent to sign electronically, and a record of who signed which version and when. This is general information, not legal advice: have your waiver reviewed for your state.",
  },
  {
    question: "Can trial students sign before their first class?",
    answer:
      "Yes. They sign online on their phone, with no account needed. When they join your gym in the app, the signature links to their account.",
  },
  {
    question: "Can a parent sign for a child?",
    answer: "Yes. Parents sign for their kids in the app, or on the online form for participants under 18.",
  },
  {
    question: "Do I have to write our waiver from scratch?",
    answer:
      "No. Start from the BJJ-US template, filled in with your gym's legal name, address and state, then edit it for your gym.",
  },
  {
    question: "Can I put our waiver on our website or Instagram?",
    answer:
      "Yes. Your gym gets its own waiver link. Add it to your website or Instagram bio, or print it as a QR code for the front desk. People sign on their phone, with no app or account needed.",
  },
  {
    question: "How do I know who hasn't signed?",
    answer: "Waiver signatures lists only who still has to sign, with each child's parent.",
  },
  {
    question: "What language is the waiver in?",
    answer:
      "English. What members sign is always the English text, even when they use the app in Portuguese or Spanish: buttons and labels follow their language, and a note tells them the waiver is in English.",
  },
]

export default function WaiversPage() {
  return (
    <ContentPage
      crumb="Waivers"
      eyebrow="Waivers"
      title="BJJ waiver template and online waivers"
      intro={
        <p>
          BJJ-US replaces the paper waiver at the front desk of your jiu-jitsu gym. Start from our BJJ waiver template, publish it, and collect signatures in the app and online. Every signature is on record, with the exact version each person signed.
        </p>
      }
      jsonLd={[
        breadcrumbJsonLd("Waivers", PATH),
        webPageJsonLd({
          name: "BJJ Waiver Template & Online Waivers for Gyms",
          path: PATH,
          description: DESCRIPTION,
          dateModified: "2026-12-16",
        }),
        faqJsonLd(FAQS),
      ]}
    >
      <div className={prose}>
        <h2>Start from the template</h2>
        <p>
          An admin adds the gym&rsquo;s legal name and address, then starts from the BJJ-US waiver template. It comes filled in with your gym&rsquo;s legal name, address and state. Review it, edit it for your gym and publish it.
        </p>
        <p>The template is a starting point, not legal advice. Have it reviewed for your state before you publish it.</p>

        <h2>What a US BJJ liability waiver typically covers</h2>
        <ul>
          <li>
            <strong>Release of liability:</strong> the participant gives up claims against the gym, its staff and its volunteers, as far as state law allows.
          </li>
          <li>
            <strong>Contact-sport risk:</strong> they understand that jiu-jitsu can cause injury, including serious injury, and choose to take part at their own risk.
          </li>
          <li>
            <strong>Emergency medical care:</strong> the gym may give first aid or call for help, and the participant covers the cost of treatment.
          </li>
          <li>
            <strong>Parent or guardian consent:</strong> an adult signs for anyone under 18.
          </li>
          <li>
            <strong>Health and injury declaration:</strong> they are fit to train and will tell the professor about injuries or medical conditions.
          </li>
          <li>
            <strong>Electronic signature consent:</strong> they agree that signing on a screen counts like signing on paper.
          </li>
          <li>
            <strong>A signing record:</strong> who signed, the date and time, and the exact version of the text.
          </li>
        </ul>
        <p>
          With BJJ-US, the template covers the first four, and the online form adds the health declaration, the electronic signature consent and the signing record.
        </p>
        <p>
          This list is a starting point, not legal advice. Waiver rules differ by state, especially for minors, so have yours reviewed for your state.
        </p>

        <h2>Three ways to sign</h2>
        <ul>
          <li>
            <strong>Members sign in the app.</strong>
          </li>
          <li>
            <strong>Trial students sign online,</strong> on their phone, before their first class and before they have an account. The form also asks how they found your gym and about their martial arts experience. They get a copy by email, and when they join, the signature links to their account.
          </li>
          <li>
            <strong>Parents sign for kids,</strong> in the app, or on the online form for participants under 18.
          </li>
        </ul>
        <p>The online waiver page shows your gym&rsquo;s logo and color, not ours.</p>

        <div className="mt-8 rounded-2xl border border-[#E63946]/30 bg-[#18181B] p-6">
          <p className="!mt-0 text-base font-semibold text-white">One waiver link, anywhere your students find you</p>
          <p className="!mt-2">
            Your gym gets its own branded waiver link: <code className="break-words">bjj-us.com/waiver/?gym=your-gym</code>. Add it to your academy&rsquo;s website or Instagram bio, or print it as a QR code for the front desk. Visitors sign before they step on the mat.
          </p>
        </div>

        <h2>See who still has to sign</h2>
        <p>
          Waiver signatures lists only who still has to sign, with each child&rsquo;s parent. Every member and child shows when they signed, which version, and who signed for them.
        </p>
      </div>

      <FaqSection items={FAQS} />

      <RelatedLinks
        links={[
          { href: "/bjj-attendance-app/", label: "Attendance" },
          { href: "/bjj-belt-tracking/", label: "Belt tracking" },
          { href: "/branded-gym-app/", label: "Branded app" },
          { href: "/compare/", label: "Compare" },
          { href: "/", label: "Home" },
        ]}
      />
    </ContentPage>
  )
}
