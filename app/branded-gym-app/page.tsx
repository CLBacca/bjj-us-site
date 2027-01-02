import type { Metadata } from "next"

import { pageMetadata } from "@/lib/page-metadata"
import { BrandedAppPreview } from "@/components/branded-app-preview"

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

const PATH = "branded-gym-app/"
const DESCRIPTION =
  "Give members an app with your gym's name, logo and colors, without building one. Members download BJJ-US, join with your invite code and see your brand."

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Branded BJJ Gym App With Your Logo & Colors | BJJ-US",
  description: DESCRIPTION,
  ogTitle: "BJJ-US: Your gym's own branded app",
})

const FAQS: FaqItem[] = [
  {
    question: "Will my gym have its own listing in the App Store?",
    answer:
      "No. Members download BJJ-US from the App Store. Once they join with your gym's invite code, the app shows your gym's name, logo and colors.",
  },
  {
    question: "Does branding cost extra?",
    answer: "No. Your name, logo and colors are always included, starting with a 30-day free trial.",
  },
  {
    question: "How do members join my gym in the app?",
    answer:
      "With an invite code from your gym. You can upload your member list as a spreadsheet (CSV) on the BJJ-US admin website, and BJJ-US creates an invite code for each adult member. Parents add their kids from their own login.",
  },
  {
    question: "Is the app available in Portuguese or Spanish?",
    answer:
      "Yes. Each member can switch the app to English, Portuguese, or Spanish in their profile.",
  },
]

export default function BrandedAppPage() {
  return (
    <ContentPage
      crumb="Branded app"
      eyebrow="Your brand"
      title="A branded app for your BJJ gym"
      intro={
        <p>
          With BJJ-US, members open an app with your gym&rsquo;s name, logo and colors, and you never build or publish an app yourself. Members download BJJ-US, join with your gym&rsquo;s invite code, and from then on the app shows your gym.
        </p>
      }
      jsonLd={[
        breadcrumbJsonLd("Branded app", PATH),
        webPageJsonLd({
          name: "Branded BJJ Gym App With Your Logo & Colors",
          path: PATH,
          description: DESCRIPTION,
          dateModified: "2027-01-01",
        }),
        faqJsonLd(FAQS),
      ]}
    >
      <BrandedAppPreview />

      <div className={prose}>
        <h2>What members see</h2>
        <ul>
          <li>Your gym&rsquo;s name, logo and colors throughout the app.</li>
          <li>Your class schedule, with what&rsquo;s on now and next.</li>
          <li>Your lesson library, from your professors.</li>
          <li>
            The weekly focus: what your professors want everyone drilling this week, with notes and links to the glossary. Set one for the whole gym, or one for each track: Gi, No-Gi, Women, Kids Gi and Kids No-Gi. Each member sees their own track&rsquo;s focus first and can tap to read the others.
          </li>
          <li>A jiu-jitsu glossary, with your gym&rsquo;s own terms beside the shared ones. Only your gym sees its terms.</li>
          <li>A round timer for rolls, positional rounds, shark tank and competition rounds, with templates such as Tabata, EMOM and 30/30, and your gym&rsquo;s own presets.</li>
          <li>Your events: seminars, camps and competitions, with sign-up in the app.</li>
          <li>Your waiver, and an online waiver page for trial students in your logo and color.</li>
        </ul>

        <h2>Change it anytime</h2>
        <p>
          Change your logo or colors and every member sees the new look right away. There&rsquo;s no app update to wait for and no extra fee.
        </p>

        <h2>Why one app instead of your own</h2>
        <p>
          Publishing your own app means a developer account, app store reviews and updates to maintain. With BJJ-US there&rsquo;s one app in the App Store, and every gym gets new features as soon as they ship. The app&rsquo;s icon and store name are BJJ-US; everything inside is your gym.
        </p>

        <h2>Your gym&rsquo;s data stays yours</h2>
        <p>Each gym&rsquo;s members, attendance and payments are kept separate from every other gym&rsquo;s.</p>

        <h2>English, Portuguese, and Spanish, with more to come</h2>
        <p>
          Each member can use the app in English, Portuguese, or Spanish, and notifications follow their choice. More languages are coming, including Italian and French.
        </p>
      </div>

      <FaqSection items={FAQS} />

      <RelatedLinks
        links={[
          { href: "/bjj-attendance-app/", label: "Attendance" },
          { href: "/bjj-belt-tracking/", label: "Belt tracking" },
          { href: "/bjj-gym-waivers/", label: "Waivers" },
          { href: "/compare/", label: "Compare" },
          { href: "/", label: "Home" },
        ]}
      />
    </ContentPage>
  )
}
