"use client"

import { useState } from "react"

const MARKUP_PRESETS = [
  { label: "1.0%", value: 1.0 },
  { label: "1.5%", value: 1.5 },
  { label: "2.0%", value: 2.0 },
  { label: "2.5%", value: 2.5 },
  { label: "3.0%", value: 3.0 },
]

function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function BillingSavingsCalculator() {
  const [monthlyVolume, setMonthlyVolume] = useState(5000)
  const [markupPct, setMarkupPct] = useState(2.0)

  const monthlySaved = Math.round((monthlyVolume * markupPct) / 100)
  const annualSaved = monthlySaved * 12

  return (
    <section
      aria-labelledby="savings-calc-heading"
      className="mt-10 rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E63946]">
            Founding member calculator
          </p>
          <h2
            id="savings-calc-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-white"
          >
            See what a percentage markup costs your gym
          </h2>
        </div>
        <p className="text-xs text-zinc-400">
          Founding members (first 10 gyms) pay 0.0% BJJ-US markup; compared with typical software payment markups
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="monthly-volume"
                className="text-sm font-medium text-zinc-200"
              >
                Monthly shop, private lesson &amp; event sales
              </label>
              <span className="font-[family-name:var(--font-mono)] text-base font-semibold text-white tabular-nums">
                {formatUsd(monthlyVolume)}/mo
              </span>
            </div>
            <input
              id="monthly-volume"
              type="range"
              min={500}
              max={20000}
              step={500}
              value={monthlyVolume}
              onChange={(e) => setMonthlyVolume(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-[#E63946]"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-zinc-500">
              <span>$500</span>
              <span>$20,000</span>
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-zinc-200">
              Typical software markup on top of card fees
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {MARKUP_PRESETS.map(({ label, value }) => {
                const active = markupPct === value
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setMarkupPct(value)}
                    className={`rounded-lg border px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "border-[#E63946] bg-[#E63946] text-white"
                        : "border-white/15 bg-[#0E0E11] text-zinc-300 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#E63946]/30 bg-[#0E0E11] p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Kept by a founding gym with 0.0% markup
            </p>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-[family-name:var(--font-display)] text-4xl font-bold leading-none tracking-tight text-white">
                {formatUsd(annualSaved)}
              </span>
              <span className="text-sm text-zinc-400">/ year</span>
            </div>
            <p className="mt-2 text-sm text-zinc-300">
              That&rsquo;s{" "}
              <span className="font-[family-name:var(--font-mono)] font-semibold text-[#E63946] tabular-nums">
                {formatUsd(monthlySaved)}/month
              </span>{" "}
              staying in your Stripe account instead of paying a {markupPct.toFixed(1)}% platform surcharge.
            </p>
          </div>
          <p className="mt-5 border-t border-white/10 pt-3 text-xs text-zinc-500">
            Standard Stripe card processing fees still apply directly between your gym and Stripe. For founding members, BJJ-US adds 0.0%.
          </p>
        </div>
      </div>
    </section>
  )
}
