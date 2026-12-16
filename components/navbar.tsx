"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, Menu, X } from "lucide-react"
import logo from "@/public/assets/logo.svg"
import { Button } from "@/components/ui/button"
import { DEMO_URL } from "@/lib/demo"

const FEATURE_LINKS = [
  { href: "/bjj-attendance-app/", label: "Attendance & Check-In" },
  { href: "/bjj-belt-tracking/", label: "Belt & Stripe Tracking" },
  { href: "/bjj-gym-billing/", label: "Zero-Markup Payments" },
  { href: "/bjj-gym-waivers/", label: "Digital Waivers" },
  { href: "/branded-gym-app/", label: "Branded Gym App" },
  { href: "/bjj-round-timer/", label: "Free BJJ Round Timer" },
  { href: "/families/", label: "Kids & Families" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  // The navbar is also on the 404 page, so links go to "/#…" and the
  // trial button falls back to the home page's signup form.
  const scrollToTrial = () => {
    setMobileOpen(false)
    const el = document.getElementById("trial-signup")
    if (el) el.scrollIntoView({ behavior: "smooth" })
    else window.location.href = "/#trial-signup"
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0E0E11]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a
          href="/"
          aria-label="BJJ-US home"
          className="flex items-center gap-2.5 font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-wide text-white whitespace-nowrap shrink-0"
        >
          <Image src={logo} alt="" width={34} height={34} priority />
          BJJ-US
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400"
        >
          <div className="group relative">
            <a
              href="/#features"
              className="inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Features
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
            </a>
            <div className="invisible absolute left-0 top-full w-56 pt-1 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <ul className="rounded-xl border border-white/10 bg-[#18181B] p-1.5 shadow-xl">
                {FEATURE_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="block rounded-lg px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {[
            { href: "/compare/", label: "Compare" },
            { href: "/#mat-sandbox", label: "Demo" },
            { href: "/#faq", label: "FAQ" },
            { href: "/support/", label: "Support" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center rounded-lg border border-white/15 px-4 text-xs font-semibold text-zinc-200 whitespace-nowrap transition-colors hover:border-white/30 hover:text-white sm:inline-flex"
          >
            Book a Demo
          </a>
          <Button
            onClick={scrollToTrial}
            size="sm"
            className="h-9 rounded-lg bg-[#E63946] px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#B42332]"
          >
            Start Trial
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-zinc-300 transition-colors hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0E0E11] px-6 py-4 md:hidden"
        >
          <ul className="space-y-1 text-sm">
            {FEATURE_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-2 py-2 text-zinc-300 hover:bg-white/5 hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="border-t border-white/10 pt-2">
              <a
                href="/compare/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2 font-medium text-zinc-200 hover:bg-white/5 hover:text-white"
              >
                Compare
              </a>
            </li>
            <li>
              <a
                href="/#mat-sandbox"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2 text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                Interactive Demo
              </a>
            </li>
            <li>
              <a
                href="/#faq"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2 text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                FAQ
              </a>
            </li>
            <li>
              <a
                href="/support/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-2 py-2 text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                Support
              </a>
            </li>
            <li className="pt-2">
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-white/15 px-3 py-2 text-center text-xs font-semibold text-zinc-200 hover:border-white/30 hover:text-white"
              >
                Book a Demo
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
