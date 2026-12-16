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

const PATH = "bjj-attendance-app/"
const DESCRIPTION =
  "An attendance app for BJJ gyms with mobile, arrival, and front-desk kiosk check-ins—where every check-in is confirmed and counts toward belt progress."

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "BJJ Attendance App for Jiu-Jitsu Gyms | BJJ-US",
  description: DESCRIPTION,
  ogTitle: "BJJ-US: Attendance you can trust",
})

const FAQS: FaqItem[] = [
  {
    question: "How does BJJ-US confirm attendance?",
    answer:
      "Members check in on their phone, automatically on arrival if enabled, or at a front-desk kiosk. Every check-in is confirmed: the phone confirms arrival at the gym, the member answers \"Did you make it?\", or a professor approves attendance after class.",
  },
  {
    question: "Does the app track where members are?",
    answer:
      "No. Arrival check-in is optional, and the gym learns only whether a member made it to a class. The location never leaves the phone.",
  },
  {
    question: "Can members be checked in automatically?",
    answer:
      "Yes, if they turn it on. With \"Check me in automatically\" on, when a member arrives at the gym and one of their classes is starting or running, the app checks them in and tells them, with Undo. If two are on at the same time, it picks the one they go to most. If it can't tell, they get a reminder to tap instead. Kids are never checked in automatically. It's off by default.",
  },
  {
    question: "What if someone forgets to check in?",
    answer: "A professor can add or remove check-ins for the last 7 days.",
  },
  {
    question: "Can parents check in their kids?",
    answer: "Yes. Parents check in their children from their own app and answer \"Did you make it?\" for them.",
  },
]

export default function AttendancePage() {
  return (
    <ContentPage
      crumb="Attendance"
      eyebrow="Attendance"
      title="The BJJ attendance app with confirmed check-ins"
      intro={
        <p>
          BJJ-US is an attendance app for Brazilian jiu-jitsu gyms. Members check in to class from their phone, automatically on arrival, or at a front-desk kiosk—and every check-in is confirmed so your attendance shows who actually trained and feeds belt progress, promotions, and reports.
        </p>
      }
      jsonLd={[
        breadcrumbJsonLd("Attendance", PATH),
        webPageJsonLd({
          name: "BJJ Attendance App for Jiu-Jitsu Gyms",
          path: PATH,
          description: DESCRIPTION,
          dateModified: "2026-12-16",
        }),
        faqJsonLd(FAQS),
      ]}
    >
      <div className={prose}>
        <h2>How every check-in is confirmed</h2>
        <p>A check-in is confirmed in one of three ways, in this order:</p>
        <ul>
          <li>
            <strong>The phone confirms arrival.</strong> With arrival check-in on, the member&rsquo;s phone tells the gym &ldquo;made it&rdquo; when it reaches the gym: yes or no, nothing else.
          </li>
          <li>
            <strong>The member answers.</strong> Otherwise the app asks &ldquo;Did you make it?&rdquo; Members can answer until 15 minutes after class, and parents answer for the kids they checked in.
          </li>
          <li>
            <strong>The professor approves.</strong> After class, professors get a reminder to approve or remove whoever is left, one by one or all at once.
          </li>
        </ul>

        <h2>Checking in to class</h2>
        <ul>
          <li>Members check in from the class schedule in the app, up to 36 hours ahead, or at a <strong>front-desk kiosk</strong> at the gym.</li>
          <li>
            <strong>Or automatically, if they choose.</strong> With &ldquo;Check me in automatically&rdquo; on, a member who arrives at the gym when one of their classes is starting or running is checked in and told, with Undo. If two are on at the same time, the app picks the one they go to most. If it can&rsquo;t tell, they get a reminder to tap instead. It&rsquo;s off by default, and kids are never checked in automatically.
          </li>
          <li>The app can remind them before class, and again when they arrive at the gym.</li>
          <li>Parents check in their kids from their own phone.</li>
          <li>Professors can check in several members at once from Class attendance, and add or remove check-ins for the last 7 days, so a forgotten check-in is easy to fix.</li>
        </ul>

        <h2>What attendance powers</h2>
        <ul>
          <li>
            <strong>Belt progress.</strong> Each day a member trains counts toward their next stripe and belt, by your gym&rsquo;s promotion guidelines. See <a href="/bjj-belt-tracking/">belt and stripe tracking</a>.
          </li>
          <li>
            <strong>Class attendance.</strong> Professors see who made it to each class, who was approved and who isn&rsquo;t confirmed yet.
          </li>
          <li>
            <strong>Reports.</strong> Owners see attendance and membership reports.
          </li>
          <li>
            <strong>Apple Health.</strong> On iPhone, members can save each confirmed class as a Martial Arts workout, with estimated calories. It&rsquo;s optional.
          </li>
        </ul>

        <h2>Locations stay on the phone</h2>
        <p>
          Arrival check-in is optional, and so is automatic check-in. When they&rsquo;re on, the gym learns only whether a member made it to a class. Members&rsquo; locations never leave their phones, and they can turn either off at any time; everything else keeps working.
        </p>
      </div>

      <FaqSection items={FAQS} />

      <RelatedLinks
        links={[
          { href: "/bjj-belt-tracking/", label: "Belt tracking" },
          { href: "/bjj-gym-waivers/", label: "Waivers" },
          { href: "/branded-gym-app/", label: "Branded app" },
          { href: "/compare/", label: "Compare" },
          { href: "/", label: "Home" },
        ]}
      />
    </ContentPage>
  )
}
