// JSON-LD for the home page, carried over from the static index.html.
// Keep the @ids (#website, #org, #app) stable: they name these entities.
import { APP_STORE_URL } from "@/lib/app-store"
import { FAQ } from "@/lib/faq"

const SITE = "https://bjj-us.com/"

export const homeStructuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE}#website`,
    name: "BJJ-US",
    alternateName: "BJJ US",
    url: SITE,
    publisher: { "@id": `${SITE}#org` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE}#org`,
    name: "BJJ-US",
    url: SITE,
    logo: `${SITE}assets/logo.png`,
    email: "support@bjj-us.com",
    telephone: "+1-984-369-5010",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@bjj-us.com",
      telephone: "+1-984-369-5010",
      areaServed: "US",
      availableLanguage: ["English", "Portuguese", "Spanish"],
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    disambiguatingDescription:
      "BJJ-US (bjj-us.com) is a US-based SaaS gym management software platform and branded mobile app built exclusively for Brazilian Jiu-Jitsu academies—not a BJJ federation, tournament organizer, or gym directory.",
    description:
      "Brazilian Jiu-Jitsu gym management software and branded member mobile app, with card payments into each gym's own Stripe account.",
    // Add Capterra and YouTube here once their links are known.
    sameAs: [APP_STORE_URL, "https://www.g2.com/products/bjj-us/reviews"],
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE}#app`,
    name: "BJJ-US",
    url: SITE,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Gym Management Software",
    operatingSystem: "iOS, Web",
    countriesSupported: "US",
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    downloadUrl: APP_STORE_URL,
    installUrl: APP_STORE_URL,
    description:
      "BJJ academy management platform with confirmed mobile, arrival, and front-desk kiosk check-ins, adult and kids belt tracking that follows the IBJJF belt system, technique video library, weekly focus by track, digital waivers, branded member apps, and shop, lesson and event payments into the gym's own Stripe account (0.0% markup for founding members, the first 10 gyms).",
    featureList: [
      "Confirmed mobile, arrival, and front-desk kiosk check-in and attendance",
      "Shop, private lesson, and event payments through Stripe into the gym's own account, with 0.0% platform markup for founding members (first 10 gyms)",
      "Front desk payment tracking for cash, checks, and Zelle, with who is behind and freezes between dates",
      "Adult and kids belt and stripe tracking that follows the IBJJF belt system",
      "Branded gym mobile app included",
      "Digital liability waivers and family accounts",
      "English, Portuguese, and Spanish member app support",
      "Arrival check-in, optionally automatic, that keeps members' locations on their phones",
      "Class schedule for Gi, No-Gi, Women, and Kids classes",
      "Promotion guidelines and promotions due dashboard",
      "Professor lesson video library, weekly focus by track, and custom gym glossary",
      "Round timer with Tabata, EMOM, 30/30 templates and gym presets",
      "Events and seminars",
      "Attendance and membership reports",
      "Apple Health workouts",
    ],
    inLanguage: ["en", "pt", "es"],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Brazilian jiu-jitsu gyms and academies in the United States",
    },
    publisher: { "@id": `${SITE}#org` },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  },
]

/** JSON for a <script type="application/ld+json">, safe to inline in HTML. */
export const toJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c")
