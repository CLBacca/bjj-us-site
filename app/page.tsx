import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Component as ShaderHero } from "@/components/ui/shader-hero"
import { ProblemSolutionSection, SpecMatrixAndBridge } from "@/components/homepage-sections"
import { CapabilitiesBento } from "@/components/capabilities-bento"
import { AcademySandbox } from "@/components/academy-sandbox"
import { Faq } from "@/components/faq"
import { TrialSignup } from "@/components/trial-signup"
import { Footer } from "@/components/footer"
import { homeStructuredData, toJsonLd } from "@/lib/structured-data"

const HOME_TITLE = "BJJ Gym Software & Member App for Jiu-Jitsu Academies | BJJ-US"
const HOME_DESCRIPTION =
  "BJJ gym software and member app for US jiu-jitsu academies: confirmed check-ins, IBJJF belt tracking, waivers, technique videos and your gym's own logo."

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    // Matches public/CNAME, sitemap.xml, and JSON-LD (https://bjj-us.com/).
    canonical: "/",
    languages: {
      "en-US": "/",
      pt: "/pt/",
      es: "/es/",
      "x-default": "/",
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    siteName: "BJJ-US",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0E0E11] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(homeStructuredData) }}
      />
      <Navbar />
      <main>
        <ShaderHero />
        <ProblemSolutionSection />
        <CapabilitiesBento />
        <AcademySandbox />
        <SpecMatrixAndBridge />
        <Faq />
        <TrialSignup />
      </main>
      <Footer />
    </div>
  )
}
