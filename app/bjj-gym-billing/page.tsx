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
  "Card payments for BJJ gyms with 0.0% platform markup, paid to your gym's own Stripe account, plus cash, check and Zelle tracking at the front desk."

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Zero-Markup Stripe Payments for Your BJJ Gym | BJJ-US",
  description: DESCRIPTION,
  ogTitle: "BJJ-US: Zero-markup Stripe payments for BJJ academies",
})

const FAQS: FaqItem[] = [
  {
    question: "Does BJJ-US charge a percentage markup on Stripe payments?",
    answer:
      "No. BJJ-US adds 0.0% on pro-shop purchases, private lessons, and paid seminar or event sign-ups. You pay only Stripe's standard card processing fees.",
  },
  {
    question: "Who receives the payouts and owns the Stripe account?",
    answer:
      "Your gym does. Payments go into your academy's own Stripe account, and your gym controls refunds, disputes, and payout schedules.",
  },
  {
    question: "What can my academy sell through BJJ-US?",
    answer:
      "Pro-shop items such as gis, rashguards, and belts, private and semi-private lessons, and paid events including seminars, camps, and in-house competitions—all with 0.0% platform surcharge.",
  },
  {
    question: "Can BJJ-US track members who pay cash, check or Zelle?",
    answer:
      "Yes. Write down each payment you take yourself on Front desk payments, on the admin website: cash, a check, Zelle, Venmo or a transfer, or your own card machine. BJJ-US shows who is behind, who is due in the next 7 days and what each member owes. It doesn't charge anyone there: it only keeps track of what your gym received.",
  },
  {
    question: "Can I freeze a membership between two dates?",
    answer:
      "Yes. Choose the first day away and the day they're back. The freeze starts and ends by itself, and the member's next payment moves by the days they were away.",
  },
  {
    question: "Can BJJ-US collect my members' monthly dues?",
    answer:
      "Not yet: automatic dues are coming soon. Each payer will agree on their own page and pay by card or bank account into your gym's own Stripe account. Our first 10 gyms, our founding members, will pay 0.0% BJJ-US markup on dues too.",
  },
  {
    question: "How do parents pay for kids' events or gear?",
    answer:
      "For children under 16, parents manage purchases and event sign-ups from their own login through a secure Stripe checkout page. There are no in-app purchases in the iOS app.",
  },
  {
    question: "Does BJJ-US show my gym's prices publicly?",
    answer:
      "Your academy's shop items are visible inside your gym's branded experience. For BJJ-US platform pricing, every gym starts with a 14-day free trial and can email support@bjj-us.com or book a demo.",
  },
]

export default function BillingPage() {
  return (
    <ContentPage
      crumb="Payments"
      eyebrow="Zero-markup payments"
      title="Zero-markup Stripe payments for BJJ gyms"
      intro={
        <p>
          Sell gear, private lessons, and seminar spots in your gym&rsquo;s app with <strong>0.0% platform markup</strong>. Card payments go to your academy&rsquo;s own Stripe account, and you pay only Stripe&rsquo;s standard processing fees.
        </p>
      }
      jsonLd={[
        breadcrumbJsonLd("Payments", PATH),
        webPageJsonLd({
          name: "Zero-Markup Stripe Payments for Your BJJ Gym",
          path: PATH,
          description: DESCRIPTION,
          dateModified: "2026-12-30",
        }),
        faqJsonLd(FAQS),
      ]}
    >
      <BillingSavingsCalculator />

      <div className={prose}>
        <h2>Your Stripe account, direct payouts</h2>
        <p>
          Many gym platforms add a hidden percentage surcharge on top of card fees or lock academies into proprietary payment processors. With BJJ-US, the Stripe account is your academy&rsquo;s own:
        </p>
        <ul>
          <li>
            <strong>0.0% BJJ-US surcharge</strong> on pro-shop items, private lessons, and paid events.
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

        <h2>Pro-shop, private lessons, and seminars in one place</h2>
        <ul>
          <li>
            <strong>Pro-shop gear:</strong> Sell academy gis, rashguards, shorts, and patches directly inside your branded member app without losing a percentage to platform fees.
          </li>
          <li>
            <strong>Private lessons &amp; packs:</strong> Members book a professor&rsquo;s free time and pay by card, with a lesson pack, or at the desk.
          </li>
          <li>
            <strong>Paid events &amp; seminars:</strong> Collect seminar, camp, and competition sign-ups via Stripe checkout—with parents signing up children under 16 from their own account.
          </li>
        </ul>

        <h2 id="front-desk">Front desk payments: cash, checks and Zelle</h2>
        <p>
          Members who pay at the desk are tracked too. On <code>admin.bjj-us.com</code>, open <strong>Front desk payments</strong> and write down each payment you take yourself: cash, a check, Zelle, Venmo or a bank transfer, or your own card machine. BJJ-US doesn&rsquo;t charge anyone or touch this money: it only keeps track of what you received.
        </p>
        <ul>
          <li>
            <strong>Who is behind:</strong> everyone on a recurring plan, sorted into Behind, Due soon (the next 7 days), Paid and Frozen, with what they owe and who to contact: the member, or a kid&rsquo;s parent.
          </li>
          <li>
            <strong>The next payment date moves by itself:</strong> record a month and it moves on a month. Part of a payment is written down without moving it.
          </li>
          <li>
            <strong>Drop-ins and other sales:</strong> a drop-in class, a joining fee or gear sold at the desk, for members and non-members.
          </li>
          <li>
            <strong>Freezes between two dates:</strong> choose the first day away and the day they&rsquo;re back. The freeze starts and ends by itself, and the next payment moves by the days they were away.
          </li>
          <li>
            <strong>Nothing is erased:</strong> a mistake is voided and stays on the list, and every payment shows who wrote it down. Export memberships and payments to a spreadsheet.
          </li>
        </ul>

        <h2>Members&rsquo; dues, charged automatically: coming soon</h2>
        <p>
          Soon BJJ-US will also charge your members&rsquo; dues on schedule. Each payer will agree to the amount, how often and the first date on their own page, and pay by card or bank account into your gym&rsquo;s own Stripe account. Our first 10 gyms, our founding members, will pay 0.0% BJJ-US markup on dues too. <a href="/bjj-membership-dues/">How automatic membership dues will work</a>.
        </p>

        <h2>Built for transparent BJJ academy operations</h2>
        <p>
          Membership status sits alongside your academy&rsquo;s roster, attendance reports, and family accounts so owners spend less time reconciling spreadsheets and more time on the mat.
        </p>
      </div>

      <FaqSection items={FAQS} />

      <RelatedLinks
        links={[
          { href: "/bjj-membership-dues/", label: "Membership dues (soon)" },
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
