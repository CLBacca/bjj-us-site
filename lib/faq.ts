// Home page FAQ. The visible FAQ and the FAQPage structured data are both
// rendered from this list, so they can't drift apart.
import { TRIAL_DAYS } from "@/lib/trial"

export interface FaqItem {
  question: string
  answer: string
}

// No prices on the site: gyms ask support for pricing.
const priceAnswer =
  `Every gym starts with a ${TRIAL_DAYS}-day free trial, and our first 5 gyms, our founding members, get 6 months free. For pricing, email support@bjj-us.com with your number of active students. ` +
  "Members always download the app for free."

export const FAQ: FaqItem[] = [
  {
    question: "What is BJJ-US?",
    answer:
      "BJJ-US is the app that keeps your Jiu-Jitsu academy in your pocket: classes, check-ins, belt progress and technique videos, all in one place. Built exclusively for Brazilian Jiu-Jitsu academies in the United States, it pairs a branded member app with a web console for owners and professors to manage attendance, IBJJF-aligned promotions, digital waivers, and shop, lesson and event payments to the gym's own Stripe account.",
  },
  {
    question: "Who is BJJ-US best for?",
    answer:
      "Best for US Brazilian Jiu-Jitsu academies—adult, kids, or family programs—that want their own branded member app, IBJJF-aligned belt tracking, confirmed attendance, and shop and event payments to their own Stripe account, without generic fitness clutter.",
  },
  {
    question: "What is BJJ academy software?",
    answer:
      "BJJ academy software, sometimes called a BJJ gym management system, is software built around how a jiu-jitsu gym runs: the class schedule, check-ins, belts and stripes, waivers, families and payments. BJJ-US is BJJ gym software for US academies: members use a free app with your gym's name, logo and colors, and owners and professors run the academy from an admin website, with confirmed check-ins, IBJJF-aligned belt and stripe tracking for adults and kids, digital waivers, and card payments for gear, private lessons and events into the gym's own Stripe account.",
  },
  {
    question: "How much does BJJ-US cost?",
    answer: priceAnswer,
  },
  {
    question: "Does BJJ-US charge a markup on Stripe payments?",
    answer:
      "Not for our founding members. Card payments go to your gym's own Stripe account, and our first 5 gyms pay 0.0% BJJ-US markup on pro-shop gear, private lessons, and paid seminars or events: only Stripe's standard processing fees. For other gyms, email support@bjj-us.com.",
  },
  {
    question: "Can BJJ-US track members who pay cash, check or Zelle?",
    answer:
      "Yes. Write down each payment you take yourself on Front desk payments, on the admin website: cash, a check, Zelle, Venmo or a transfer, or your own card machine. BJJ-US shows who is behind, who is due in the next 7 days and what each member owes. It doesn't charge anyone there: it only keeps track of what your gym received.",
  },
  {
    question: "Can BJJ-US collect members' monthly dues?",
    answer:
      "Yes. We set it up with you when you join. You ask members from the admin website, each payer agrees to the amount, how often and the first date on their own page and adds a card or bank account, and Stripe charges them on schedule into your gym's own Stripe account. Our first 5 gyms, our founding members, pay 0.0% BJJ-US markup on dues. Cash, check and Zelle payments are tracked on Front desk payments.",
  },
  {
    question: "Does my gym get its own branded app?",
    answer:
      "Yes. Members download BJJ-US free and join with your gym's invite code; from then on the app shows your gym's name, logo and colors. Change them anytime and every member sees the new look immediately, with no app update and no extra fee.",
  },
  {
    question: "How does check-in and attendance work?",
    answer:
      'Members check in from the app, automatically when they arrive if they turn it on, or at a front-desk kiosk. Every check-in is confirmed: with arrival check-in on, the member\'s phone tells the gym they made it (yes or no—the location never leaves the phone); otherwise the app asks "Did you make it?", and after class the professor approves or removes whoever is left.',
  },
  {
    question: "How does BJJ-US track belts and promotions?",
    answer:
      "BJJ-US follows the IBJJF adult and kids belt systems by age, with stripes. It counts each student's confirmed training days and months at their current belt, and shows professors who meets your gym's promotion guidelines. The professor always makes the final promotion decision.",
  },
  {
    question: "Can academies share their own technique videos and weekly focus?",
    answer:
      "Yes. Professors publish their own lesson video library, set a weekly focus for the whole gym or by track (Gi, No-Gi, Women, Kids Gi, Kids No-Gi), and add academy-specific terms to the jiu-jitsu glossary—keeping students focused between classes with no ads or distracting social feeds.",
  },
  {
    question: "Can parents manage their kids' accounts?",
    answer:
      "Yes. A parent manages their children under 16 from one login: checking them in to class, viewing the schedule, following belt and stripe progress, and signing the gym's waiver for them.",
  },
  {
    question: "Does BJJ-US handle digital waivers?",
    answer:
      "Yes. Start from our waiver template with your gym's legal name, address and state filled in. Members sign in the app, trial students sign online on your branded waiver page before their first class, and parents sign for kids. Every signature is stored with the exact version signed.",
  },
  {
    question: "Is BJJ-US available on iPhone, Android, and the web?",
    answer:
      "The BJJ-US member app is live on iPhone and iPad on the App Store, and owners and professors manage the academy from any browser at admin.bjj-us.com. The Android member app is in testing and coming soon.",
  },
  {
    question: "Can I import my current members and how fast can my gym go live?",
    answer:
      "Your gym can go live the same day. Send us your gym's name, logo, brand color and owner email, then import your members on admin.bjj-us.com from your old gym software's export, whatever its column names, or from our template: names, birth dates, belts, stripes, parent links and plans. You can import your class history too, so past training days count toward each member's next stripe or belt. BJJ-US creates an invite code for each adult member to join.",
  },
  {
    question: "Does BJJ-US have a round timer?",
    answer:
      "Yes. Members open a round timer from the app's Train tab for rolls, positional rounds, shark tank and competition rounds. It has a start bell, a countdown ring and a template library with Tabata, EMOM, 30/30, drills and more, and staff can save the gym's own presets.",
  },
  {
    question: "Is my gym's data private and where is it hosted?",
    answer:
      "Yes. All data is stored and processed in the United States, each gym's members, attendance and payments are isolated at the database level, we never show ads or sell data, and members' phone locations never leave their phones.",
  },
  {
    question: "What languages does BJJ-US support?",
    answer:
      "The app is in English, Portuguese, and Spanish, and more languages are coming, including Italian and French. Each member picks their language, and notifications follow their choice.",
  },
]
