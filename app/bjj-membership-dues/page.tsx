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

// Members' dues: JJ APP src/dues.py, dues_router.py and dues_page.py, and the
// payer's page in public/pay/. Every claim here is what that code does; no fee
// is claimed for dues (the founding members' shop, lesson and event 0.0% is on /bjj-gym-billing/).
// Needs Stripe Connect on in production (STRIPE_CONNECT_CLIENT_ID on Render):
// the backend refuses dues without it. Still off on 2027-01-01: the owner chose
// to say it's available and switch it on with the first gym that joins, so the
// page says we set it up with each gym.
const PATH = "bjj-membership-dues/"
const DESCRIPTION =
  "Automatic BJJ membership dues. Each payer agrees on their own page and pays by card or bank account, straight into your gym's Stripe account."

export const metadata: Metadata = pageMetadata({
  path: PATH,
  title: "Automatic Membership Dues for BJJ Gyms | BJJ-US",
  description: DESCRIPTION,
  ogTitle: "Automatic membership dues for BJJ academies",
})

const FAQS: FaqItem[] = [
  {
    question: "Can BJJ-US collect my members' monthly dues automatically?",
    answer:
      "Yes. We set it up with you and connect your gym's own Stripe account. Then you ask your members from the Dues page on the admin website. Once a payer agrees, Stripe charges their card or bank account on schedule, and the money goes to your gym's own Stripe account.",
  },
  {
    question: "Is anyone charged without agreeing?",
    answer:
      "No. Nobody is charged until the payer has agreed, on their own page, to the amount, how often they pay and the date of the first charge, and has added a card or bank account.",
  },
  {
    question: "Does BJJ-US take a cut of members' dues?",
    answer:
      "Our first 5 gyms, our founding members, pay 0.0% BJJ-US markup on dues: only Stripe's standard fees. For other gyms, email support@bjj-us.com.",
  },
  {
    question: "Where does the money go?",
    answer:
      "To your gym's own Stripe account. Your gym sees every payment in its Stripe dashboard and gets its payouts straight from Stripe.",
  },
  {
    question: "Can a parent pay for several kids?",
    answer:
      "Yes. A parent agrees once and pays for all their kids' memberships with the same card or bank account. For a member under 18, a parent or another adult in the family pays.",
  },
  {
    question: "What happens when a payment fails?",
    answer:
      "Stripe tries the payment again. The payer gets an email with a link to their payment page, where they can use another card or bank account, and the payment shows as overdue on your Dues page. Nothing is cancelled automatically: your staff decide what happens next.",
  },
  {
    question: "Can members pay by bank account?",
    answer:
      "Yes, if your gym allows it. Turn on ACH Direct Debit in your Stripe account, then allow bank accounts on the Dues page. A bank payment takes about four days to go through.",
  },
  {
    question: "We're moving from another system. Will members be charged twice?",
    answer:
      "Not if you turn off their payments in the old system first. The member import keeps each member's next payment date, and the Dues page suggests that date for their first charge in BJJ-US.",
  },
]

export default function MembershipDuesPage() {
  return (
    <ContentPage
      crumb="Membership dues"
      eyebrow="Membership dues"
      title="Automatic membership dues for BJJ gyms"
      intro={
        <>
          <p>
            Charge your members&rsquo; dues automatically, weekly to yearly. Each payer agrees to the amount, how
            often they pay and the first date on their own page, and the money goes to your gym&rsquo;s own Stripe
            account. We set it up with you when you join.
          </p>
          <p>
            Some members pay by cash, check or Zelle? Track those, and who is behind, with{" "}
            <a href="/bjj-gym-billing/#front-desk">front desk payments</a>.
          </p>
        </>
      }
      jsonLd={[
        breadcrumbJsonLd("Membership dues", PATH),
        webPageJsonLd({
          name: "Automatic Membership Dues for BJJ Gyms",
          path: PATH,
          description: DESCRIPTION,
          dateModified: "2027-01-01",
        }),
        faqJsonLd(FAQS),
      ]}
    >
      <div className={prose}>
        <h2>How it works</h2>
        <ol>
          <li>
            <strong>We connect your Stripe account.</strong> We do it with you, with the account your gym already has or a
            new one.
          </li>
          <li>
            <strong>Write how a member cancels.</strong> Your words appear in every payment agreement, so payers know
            how to stop before they agree.
          </li>
          <li>
            <strong>Ask your members.</strong> On <code>admin.bjj-us.com</code>, open Billing, then Dues. Choose the
            members and the date of each first charge. BJJ-US emails each payer a link to their own payment page, or
            you copy the link and send it yourself.
          </li>
          <li>
            <strong>The payer agrees.</strong> Their page shows your gym&rsquo;s name, logo and colors, and what they
            pay: each membership, its price, how often and the first date. They tick the box, type their name, and add
            a card or bank account on Stripe&rsquo;s page. They get a copy of the agreement by email.
          </li>
          <li>
            <strong>Stripe charges on schedule.</strong> Weekly, every 2 weeks, monthly, every 3 months, every 6
            months or yearly, as the member&rsquo;s plan says. Every payment goes to your gym&rsquo;s own Stripe
            account.
          </li>
        </ol>

        <h2>Founding members: 0.0% markup on dues</h2>
        <p>
          Our first 5 gyms are <a href="/founding-gyms/">founding members</a>: they get 6 months free, and BJJ-US adds 0.0% to their members&rsquo; dues, so they pay only
          Stripe&rsquo;s standard fees. For other gyms, email{" "}
          <a href="mailto:support@bjj-us.com">support@bjj-us.com</a>.
        </p>

        <h2>Built for families</h2>
        <p>
          A parent agrees once and pays for all their kids&rsquo; memberships with the same card or bank account. A
          member under 18, a parent or another adult in the family pays. The payment page is in English, Portuguese
          and Spanish; the agreement itself stays in English, the language it&rsquo;s signed in.
        </p>

        <h2>When a payment fails</h2>
        <ul>
          <li>Stripe tries the payment again, on the retry schedule set in your Stripe account.</li>
          <li>
            The payer gets an email with a link to their payment page, where they can use another card or bank
            account.
          </li>
          <li>The payment shows as overdue on your Dues page, and your admins get a notification.</li>
          <li>
            Nothing is cancelled automatically: one bad week shouldn&rsquo;t stop a member&rsquo;s payments, so your
            staff decide what happens next.
          </li>
        </ul>

        <h2>Payments follow the membership</h2>
        <ul>
          <li>
            <strong>Freeze a membership</strong> and its charges pause; reactivate it and they start again.
          </li>
          <li>
            <strong>Cancel a membership</strong> and its charges stop.
          </li>
          <li>
            <strong>Change the price</strong> and the payer gets an email with the new amount, when it starts and how
            to cancel.
          </li>
          <li>
            <strong>Move a member to a new plan</strong> and the payer agrees to the new plan before it&rsquo;s
            charged.
          </li>
          <li>
            <strong>Stop dues or refund a payment</strong> from the Dues page at any time. Stopping keeps the
            membership; a refund goes back to the card or bank account it came from.
          </li>
        </ul>

        <h2>Safe for members and for your gym</h2>
        <ul>
          <li>
            Card numbers go straight to Stripe. BJJ-US and your gym never see them.
          </li>
          <li>
            A payment link belongs to one payer and expires after 30 days. It can only add a card or bank account and
            agree: it can&rsquo;t show past payments or change anything else.
          </li>
          <li>
            Only your gym&rsquo;s admins can ask for dues, stop them or refund a payment, and each of those actions
            is recorded with who did it.
          </li>
        </ul>

        <h2>Moving from another system</h2>
        <p>
          Turn off your members&rsquo; payments in the old system first, or they&rsquo;ll be charged twice. When you
          import your members, BJJ-US keeps each one&rsquo;s next payment date, and the Dues page suggests it for
          their first charge.
        </p>
      </div>

      <FaqSection items={FAQS} />

      <RelatedLinks
        links={[
          { href: "/bjj-gym-billing/", label: "Shop, lesson & event payments" },
          { href: "/families/", label: "Families" },
          { href: "/bjj-attendance-app/", label: "Attendance" },
          { href: "/branded-gym-app/", label: "Branded app" },
          { href: "/compare/", label: "Compare" },
          { href: "/", label: "Home" },
        ]}
      />
    </ContentPage>
  )
}
