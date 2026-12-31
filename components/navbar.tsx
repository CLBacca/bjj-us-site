"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronDown, Menu, X } from "lucide-react"
import logo from "@/public/assets/logo.svg"
import { Button } from "@/components/ui/button"
import { LanguageLinks } from "@/components/language-links"
import { DEMO_URL } from "@/lib/demo"
import { HOME, NAV, type Lang } from "@/lib/i18n"

export function Navbar({ lang = "en" }: { lang?: Lang }) {
  const text = NAV[lang]
  const [mobileOpen, setMobileOpen] = useState(false)

  // The navbar is also on the 404 page, so links go to "/#…" and the
  // trial button falls back to the home page's signup form.
  const scrollToTrial = () => {
    setMobileOpen(false)
    const el = document.getElementById("trial-signup")
    if (el) el.scrollIntoView({ behavior: "smooth" })
    else window.location.href = `${HOME[lang]}#trial-signup`
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0E0E11]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 max-[380px]:gap-1.5 max-[380px]:px-2.5 sm:gap-6 sm:px-6">
        <a
          href={HOME[lang]}
          aria-label={text.home}
          className="flex items-center gap-2.5 max-[380px]:gap-1.5 font-[family-name:var(--font-display)] text-lg max-[380px]:text-base font-bold uppercase tracking-wide text-white whitespace-nowrap shrink-0"
        >
          <Image src={logo} alt="" width={34} height={34} priority />
          BJJ-US
        </a>

        <nav
          aria-label={text.primary}
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-400"
        >
          {text.featureLinks.length ? (
            <div className="group relative">
              <a
                href={text.featuresHref}
                className="inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white"
              >
                {text.features}
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
              </a>
              <div className="invisible absolute left-0 top-full w-56 pt-1 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul className="rounded-xl border border-white/10 bg-[#18181B] p-1.5 shadow-xl">
                  {text.featureLinks.map(({ href, label }) => (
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
          ) : null}

          {(text.featureLinks.length ? text.links : [{ href: text.featuresHref, label: text.features }, ...text.links]).map(
            ({ href, label }) => (
              <a
                key={href}
                href={href}
                className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4"
              >
                {label}
              </a>
            ),
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2 max-[380px]:gap-1">
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center rounded-lg border border-white/15 px-4 text-xs font-semibold text-zinc-200 whitespace-nowrap transition-colors hover:border-white/30 hover:text-white sm:inline-flex"
          >
            {text.demo}
          </a>
          <Button
            onClick={scrollToTrial}
            size="sm"
            className="h-9 rounded-lg bg-[#E63946] px-4 max-[380px]:px-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#B42332]"
          >
            {text.trial}
          </Button>
          <LanguageLinks lang={lang} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? text.closeMenu : text.openMenu}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-zinc-300 transition-colors hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={text.mobile}
          className="border-t border-white/10 bg-[#0E0E11] px-6 py-4 lg:hidden"
        >
          <ul className="space-y-1 text-sm">
            {(text.featureLinks.length ? text.featureLinks : [{ href: text.featuresHref, label: text.features }]).map(
              ({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2 py-2 text-zinc-300 hover:bg-white/5 hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ),
            )}
            {text.links.map(({ href, label }, i) => (
              <li key={href} className={i === 0 ? "border-t border-white/10 pt-2" : undefined}>
                <a
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-2 py-2 text-zinc-300 hover:bg-white/5 hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-white/15 px-3 py-2 text-center text-xs font-semibold text-zinc-200 hover:border-white/30 hover:text-white"
              >
                {text.demo}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
