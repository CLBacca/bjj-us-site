import { ArrowRight, CheckCircle2, Layers, Shield, TrendingUp } from "lucide-react"

const CHALLENGES = [
  {
    icon: Layers,
    title: "Fragmented gym tools",
    problem:
      "Academy owners juggle separate tools for shop sales, attendance kiosks, paper waivers, and technique video links.",
    solution:
      "BJJ-US puts check-ins, schedules, belt tracking, waivers, shop and event payments, and your lesson library in one branded app.",
    impact:
      "Less front-desk admin and one clean experience for owners, professors, parents, and students.",
  },
  {
    icon: CheckCircle2,
    title: "Spreadsheets & guesswork promotions",
    problem:
      "Tracking attendance on paper or unverified self-check-ins makes it hard to know who truly put in the training days.",
    solution:
      "Every check-in is confirmed—by phone arrival, member confirmation, kiosk, or professor approval—and feeds directly into IBJJF-aligned belt and stripe guidelines.",
    impact:
      "Professors walk onto the mat knowing exactly who is due for a stripe or belt, while keeping every promotion decision in the coach's hands.",
  },
  {
    icon: TrendingUp,
    title: "White-belt drop-off between classes",
    problem:
      "New students often lose momentum when they can't see their progress or remember what was drilled earlier in the week.",
    solution:
      "Students track their confirmed training days, belt progress, weekly track focus, custom gym glossary, and professor lesson videos in a distraction-free app.",
    impact:
      "Clearer progression and stronger retention—without noisy social feeds, ads, or leaderboards.",
  },
]

const CAPABILITY_ROWS = [
  {
    area: "Who it's for",
    detail: "Brazilian Jiu-Jitsu academies in the United States (adult, kids, and family programs).",
  },
  {
    area: "Platforms",
    detail: "iOS member app (live on the App Store), Web admin & professor console (admin.bjj-us.com), and Android (under test phase, coming soon).",
  },
  {
    area: "Check-in & attendance",
    detail:
      "One-tap mobile check-in, optional automatic arrival check-in, front-desk kiosk check-in, and professor post-class verification.",
  },
  {
    area: "Belt & stripe system",
    detail:
      "IBJJF-aligned adult belts (White–Black, Coral, Red) and kids belts by age (Gray–Green), tracked by confirmed training days and months at belt.",
  },
  {
    area: "Curriculum & training tools",
    detail:
      "Professor lesson library, weekly focus by track (Gi, No-Gi, Women, Kids Gi, Kids No-Gi), academy-specific glossary, illustrated technique stories, and round timer with templates & gym presets.",
  },
  {
    area: "Payments & shop",
    detail:
      "Card payments for pro-shop gear, private lessons, and paid seminars go to your gym's own Stripe account, with 0.0% platform markup for founding members (our first 5 gyms, who also get 6 months free). Cash, check and Zelle payments are tracked at the front desk, with who is behind and freezes between dates. Membership dues can be charged automatically, once each payer agrees.",
  },
  {
    area: "Waivers & families",
    detail:
      "Editable digital waiver template, branded online waiver page for trial students, versioned signatures, and one parent login managing kids under 16.",
  },
  {
    area: "Languages & privacy",
    detail:
      "English, Portuguese, and Spanish live (Italian and French planned). All data stored in the United States; no ads, no data selling, strict gym-level database isolation.",
  },
]

const LAUNCH_STEPS = [
  {
    step: "01",
    title: "Send your gym's branding",
    text: "Share your academy name, logo, brand color, and owner email. We configure your branded gym the same day.",
  },
  {
    step: "02",
    title: "Import members & add your schedule",
    text: "Import your members from your old gym software's export (any column names) or our template on admin.bjj-us.com, add your class schedule, and set your promotion guidelines.",
  },
  {
    step: "03",
    title: "Go live on the mat",
    text: "Members download the free BJJ-US app, enter their invite code, and immediately see your academy's name, logo, and colors.",
  },
]

export function ProblemSolutionSection() {
  return (
    <section
      aria-labelledby="challenges-heading"
      className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20 sm:py-24"
    >
      <div className="mb-12 max-w-2xl">
        <p className="text-sm font-medium text-[#E63946]">Why academies switch</p>
        <h2
          id="challenges-heading"
          className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          Built to solve the daily bottlenecks of a BJJ academy
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          BJJ-US replaces scattered spreadsheets, generic fitness apps, and paper clipboards with one system designed around how Jiu-Jitsu schools actually operate.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CHALLENGES.map(({ icon: Icon, title, problem, solution, impact }) => (
          <article
            key={title}
            className="flex flex-col rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-7"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#E63946]/30 bg-[#E63946]/10 text-[#E63946]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Problem
                </dt>
                <dd className="mt-1 text-zinc-400">{problem}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#E63946]">
                  Solution
                </dt>
                <dd className="mt-1 text-zinc-200">{solution}</dd>
              </div>
              <div className="border-t border-white/10 pt-3">
                <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Impact
                </dt>
                <dd className="mt-1 text-zinc-300">{impact}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}

export function SpecMatrixAndBridge() {
  return (
    <section
      aria-labelledby="platform-specs-heading"
      className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20 sm:py-24"
    >
      {/* Capability matrix: structured HTML table for scannability & AI extraction */}
      <div className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-[#E63946]">Platform overview</p>
        <h2
          id="platform-specs-heading"
          className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          Everything BJJ-US includes out of the box
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Every academy gets the full BJJ-specific platform—branded member app, confirmed attendance, belt tracking, training tools, digital waivers, and shop and event payments to your own Stripe account.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#18181B]">
        {/* On phones each row stacks: the capability above its description */}
        <table className="w-full border-collapse text-left text-sm sm:min-w-[560px]">
          <thead className="hidden text-xs uppercase tracking-wider text-zinc-400 sm:table-header-group">
            <tr className="border-b border-white/10">
              <th scope="col" className="w-1/4 px-6 py-4 font-semibold">
                Capability
              </th>
              <th scope="col" className="px-6 py-4 font-semibold">
                Included in BJJ-US
              </th>
            </tr>
          </thead>
          <tbody className="block divide-y divide-white/10 sm:table-row-group">
            {CAPABILITY_ROWS.map((row) => (
              <tr key={row.area} className="block align-top sm:table-row">
                <th scope="row" className="block px-5 pb-1 pt-4 font-semibold text-white sm:table-cell sm:px-6 sm:py-4">
                  {row.area}
                </th>
                <td className="block px-5 pb-4 leading-relaxed text-zinc-300 sm:table-cell sm:px-6 sm:py-4">
                  {row.detail}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Same-day launch + Anonymous real-academy trust + Comparison bridge */}
      <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {LAUNCH_STEPS.map(({ step, title, text }) => (
          <div
            key={step}
            className="rounded-2xl border border-white/10 bg-[#18181B] p-6"
          >
            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#E63946]">
              STEP {step}
            </span>
            <h3 className="mt-2 text-lg font-bold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E63946]">
            <Shield className="h-4 w-4" aria-hidden="true" />
            Built on real mats
          </div>
          <h3 className="mt-3 text-xl font-bold text-white">
            Built in a live US Brazilian Jiu-Jitsu academy
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            BJJ-US is built and used in daily adult and kids classes at a live US Brazilian Jiu-Jitsu academy—handling real mat check-ins, family accounts, and belt promotions. All academy data is stored in the United States, isolated per gym at the database level, with zero ads and zero data selling.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#E63946]/30 bg-[#18181B] p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E63946]">
              Compare options
            </p>
            <h3 className="mt-3 text-xl font-bold text-white">
              Switching from general gym software?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              See how a BJJ-only platform compares side by side against general fitness and multi-discipline gym software across IBJJF belt rules, confirmed check-ins, branded apps, Stripe fees, and multilingual support.
            </p>
          </div>
          <div className="mt-6">
            <a
              href="/compare/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E63946] underline-offset-4 hover:underline"
            >
              Read BJJ-US vs. general gym software
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
