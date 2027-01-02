"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { MeshGradient } from "@paper-design/shaders-react"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { TRIAL_DAYS } from "@/lib/trial"

export interface ShaderHeroProps {
  onStartTrial?: () => void
  onExploreSandbox?: () => void
}

export const Component = ({ onStartTrial, onExploreSandbox }: ShaderHeroProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isActive, setIsActive] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const handleMouseEnter = () => setIsActive(true)
    const handleMouseLeave = () => setIsActive(false)

    const container = containerRef.current
    if (container) {
      container.addEventListener("mouseenter", handleMouseEnter)
      container.addEventListener("mouseleave", handleMouseLeave)
    }
    return () => {
      if (container) {
        container.removeEventListener("mouseenter", handleMouseEnter)
        container.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [])

  const handlePrimaryAction = () => {
    if (onStartTrial) {
      onStartTrial()
      return
    }
    const target = document.getElementById("trial-signup")
    target?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSecondaryAction = () => {
    if (onExploreSandbox) {
      onExploreSandbox()
      return
    }
    const target = document.getElementById("mat-sandbox")
    target?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[88vh] w-full overflow-hidden bg-black flex items-center justify-center pt-24 pb-16"
    >
      {prefersReducedMotion ? (
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(230,57,70,0.32),_rgba(14,14,17,0.92)_65%)]"
          aria-hidden="true"
        />
      ) : (
        <>
          <MeshGradient
            className="pointer-events-none absolute inset-0 h-full w-full"
            colors={["#000000", "#161616", "#2e2e2e", "#E63946"]}
            distortion={0.85}
            swirl={0.55}
            speed={isActive ? 0.35 : 0.22}
          />
          <MeshGradient
            className="pointer-events-none absolute inset-0 h-full w-full opacity-30 mix-blend-screen"
            colors={["#000000", "#ffffff", "#161616"]}
            distortion={0.45}
            swirl={0.75}
            grainOverlay={0.14}
            speed={isActive ? 0.22 : 0.14}
          />
        </>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-[#0E0E11]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-5 flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-zinc-200">
          <ShieldCheck className="h-4 w-4 text-[#E63946]" aria-hidden="true" />
          BJJ Academy App &amp; Jiu-Jitsu Gym Software
        </p>

        {/* Rendered visible in static HTML (no opacity:0 on SSR) for fast LCP,
            crawlers, and screen readers. */}
        <h1 className="max-w-4xl text-balance text-5xl font-extrabold tracking-tight text-white drop-shadow-lg sm:text-6xl md:text-7xl">
          The BJJ Gym Software Built for Real Mats
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg md:text-xl">
          BJJ-US is the app that keeps your Jiu-Jitsu academy in your pocket: classes, check-ins, belt progress and technique videos, all in one place.
        </p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400">
          Built exclusively for US Brazilian Jiu-Jitsu academies—with IBJJF-aligned belt tracking, digital waivers, shop and event payments to your own Stripe account, and your gym&rsquo;s own name, logo, and colors.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            onClick={handlePrimaryAction}
            className="h-13 rounded-xl bg-[#E63946] px-7 text-base font-semibold text-white hover:bg-[#B42332]"
            size="lg"
          >
            Start Free Trial
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            onClick={handleSecondaryAction}
            variant="outline"
            className="h-13 rounded-xl border-white/20 bg-black/40 px-6 text-base font-medium text-zinc-100 backdrop-blur-md hover:bg-white/10"
            size="lg"
          >
            Test Mat Check-In Demo
          </Button>
        </div>

        {/* Small screens: a 2x2 grid with no separators, so no dot is left
            at the end of a wrapped line. Wider: one row with dots. */}
        <ul className="mt-12 grid grid-cols-[auto_auto] justify-center gap-x-6 gap-y-2 text-xs text-zinc-400 md:flex md:items-center md:gap-x-4">
          {["First 5 gyms: 6 months free", `${TRIAL_DAYS}-day free trial`, "Free app for your members", "US-hosted data"].map((point, i) => (
            <li key={point} className="md:flex md:items-center md:gap-4">
              {i > 0 && <span aria-hidden="true" className="hidden md:inline">·</span>}
              {i === 0 ? (
                <a href="/founding-gyms/" className="text-zinc-200 underline underline-offset-4 hover:text-white">
                  {point}
                </a>
              ) : (
                point
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export const ShaderHero = Component
