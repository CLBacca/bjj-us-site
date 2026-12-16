import type { Metadata } from "next"

import { pageMetadata } from "@/lib/page-metadata"
import { BillingSavingsCalculator } from "@/components/billing-savings-calculator"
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

const PATH = "bjj-gym-billing/"
const DESCRIPTION =
  "Direct Stripe Connect billing for Brazilian Jiu-Jitsu academies with 0.0% platform markup on memberships, family plans, pro-shop gear, and paid seminars."

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Zero-Markup BJJ Gym Billing Software | BJJ-US",
  description: DESCRIPTION,
  ogTitle: "BJJ-US: Zero-markup Stripe billing for BJJ academies",
})

const FAQS: FaqItem[] = [
  {
    question: "Does BJJ-US charge a percentage markup on Stripe payments?",
    answer:
      "No. BJJ-US adds 0.0% on recurring memberships, pro-shop purchases, and paid seminar or event sign-ups. You connect your gym's own Stripe account through Stripe Connect and pay only Stripe's standard card processing fees.",
  },
  {
    question: "Who receives member payouts and owns the Stripe account?",
    answer:
      "Your gym does. Payments go directly into your academy's own Stripe account, and your gym controls refunds, disputes, and payout schedules.",
  },
  {
    question: "What can my academy sell through BJJ-US?",
    answer:
      "Recurring adult and kids memberships, pro-shop items such as gis, rashguards, and belts, and paid events including seminars, camps, and in-house competitions—all with 0.0% platform surcharge.",
  },
  {
    question: "How do parents pay for kids' events or gear?",
    answer:
      "For children under 16, parents manage purchases and event sign-ups from their own login through a secure Stripe checkout page. There are no in-app purchases in the iOS app.",
  },
  {
    question: "Does BJJ-US show my membership prices publicly?",
    answer:
      "Your academy's membership plans and shop items are visible inside your gym's branded experience. For BJJ-US platform pricing, every gym starts with a 14-day free trial and can email support@bjj-us.com or book a demo.",
  },
]

export default function BillingPage() {
  return (
    <ContentPage
      crumb="Billing"
      eyebrow="Zero-markup billing"
      title="Zero-markup Stripe billing for BJJ gyms"
      intro={
        <p>
          BJJ-US connects directly to your academy&rsquo;s own Stripe account through Stripe Connect with <strong>0.0% platform markup</strong>. Keep 100% of your tuition, pro-shop orders, and seminar sign-ups minus Stripe&rsquo;s standard processing fees.
        </p>
      }
      jsonLd={[
        breadcrumbJsonLd("Billing", PATH),
        webPageJsonLd({
          name: "Zero-Markup BJJ Gym Billing Software",
          path: PATH,
          description: DESCRIPTION,
          dateModified: "2026-12-16",
        }),
        faqJsonLd(FAQS),
      ]}
    >
      <BillingSavingsCalculator />

      <div className={prose}>
        <h2>Your Stripe account, direct payouts</h2>
        <p>
          Many gym platforms add a hidden percentage surcharge on top of card fees or lock academies into proprietary payment processors. With BJJ-US, your academy connects its own Stripe account directly:
        </p>
        <ul>
          <li>
            <strong>0.0% BJJ-US surcharge</strong> on monthly memberships, pro-shop items, and paid events.
          </li>
          <li>
            <strong>Direct payouts</strong> straight from Stripe into your academy&rsquo;s bank account.
          </li>
          <li>
            <strong>Full ownership</strong> of your payment records, refunds, and Stripe dashboard.
          </li>
          <li>
            <strong>Card numbers never touch BJJ-US</strong>—payments are processed securely by Stripe.
          </li>
        </ul>

        <h2>Memberships, pro-shop, and seminars in one place</h2>
        <ul>
          <li>
            <strong>Recurring memberships &amp; plans:</strong> Track active member plans and membership status alongside confirmed class attendance and reports on <code>admin.bjj-us.com</code>.
          </li>
          <li>
            <strong>Pro-shop gear:</strong> Sell academy gis, rashguards, shorts, and patches directly inside your branded member app without losing a percentage to platform fees.
          </li>
          <li>
            <strong>Paid events &amp; seminars:</strong> Collect seminar, camp, and competition sign-ups via Stripe checkout—with parents signing up children under 16 from their own account.
          </li>
        </ul>

        <h2>Built for transparent BJJ academy operations</h2>
        <p>
          Membership status connects directly with your academy&rsquo;s roster, attendance reports, and family accounts so owners spend less time reconciling spreadsheets and more time on the mat.
        </p>
      </div>

      <FaqSection items={FAQS} />

      <RelatedLinks
        links={[
          { href: "/bjj-attendance-app/", label: "Attendance" },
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
