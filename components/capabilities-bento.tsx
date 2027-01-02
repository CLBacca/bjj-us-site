import Image from "next/image"
import matAcademyImg from "@/src/assets/images/bjj_mat_academy.webp"
import beltsRackImg from "@/src/assets/images/bjj_belts_rack.webp"
import { ArrowRight, Check } from "lucide-react"

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#E63946] underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  )
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E63946]" aria-hidden="true" />
      <span>{children}</span>
    </li>
  )
}

export function CapabilitiesBento() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl border-t border-white/10 px-6 py-24 sm:py-28"
    >
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#E63946]">
            Built exclusively for Jiu-Jitsu schools
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Every workflow from <span className="whitespace-nowrap">check-in</span> to belt promotion
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-400">
          Generic gym software forces BJJ academies into fitness-class templates. BJJ-US models belts, stripes, training days, technique curricula, waivers, and family accounts natively.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 01. Check-in & attendance (col-span-2) */}
        <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#18181B] lg:col-span-2">
          <div className="relative h-56 w-full overflow-hidden bg-zinc-900 sm:h-80">
            <Image
              src={matAcademyImg}
              alt="Athletes training on slate tatami mats inside a modern Brazilian Jiu-Jitsu academy"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-[#18181B]/45 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative -mt-12 p-6 sm:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                01. Mat-Side &amp; Kiosk Attendance Tracking
              </h3>
              <span className="text-xs text-zinc-400">Every check-in confirmed</span>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
              BJJ-US confirms every class check-in across Gi, No-Gi, and kids classes—via the member&rsquo;s phone, optional automatic arrival check-in, or a front-desk kiosk. Arrival confirmation keeps member locations on their phones, and professors approve anyone left after class. Every confirmed class counts toward belt progression.
            </p>
            <MoreLink href="/bjj-attendance-app/">More about attendance</MoreLink>
          </div>
        </article>

        {/* 02. Card payments, 0.0% markup for founding members (col-span-1) */}
        <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-white">02. Card Payments to Your Own Stripe</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Sell gear, private lessons, and seminar spots in the app. Card payments go to your gym&rsquo;s own Stripe account. Our founding members, the first 5 gyms, get 6 months free and pay 0.0% BJJ-US markup: only Stripe&rsquo;s standard card fees.
            </p>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs text-zinc-400">Founding members&rsquo; markup</span>
              <span className="font-[family-name:var(--font-display)] text-4xl font-bold leading-none tracking-tight text-white">
                0.0%
              </span>
            </div>
            <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
              <CheckItem>Pro-shop gear sold in the app</CheckItem>
              <CheckItem>Private lessons &amp; lesson packs</CheckItem>
              <CheckItem>Paid event &amp; seminar sign-ups</CheckItem>
            </ul>
            <MoreLink href="/bjj-gym-billing/">Card payments &amp; founding offer</MoreLink>
          </div>
        </article>

        {/* 03. Belt & stripe tracking (col-span-1) */}
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#18181B]">
          <div className="relative h-48 w-full overflow-hidden bg-zinc-900 sm:h-56">
            <Image
              src={beltsRackImg}
              alt="Brazilian Jiu-Jitsu belts in white, blue, purple, brown, and black arranged on a wooden bench"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
            <div>
              <h3 className="text-xl font-bold text-white">03. Automated Belt &amp; Stripe Tracking</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                BJJ-US follows the IBJJF belt system by age, counting confirmed training days and months at belt so professors see who meets promotion guidelines—while always keeping the final decision with the coach.
              </p>
              <MoreLink href="/bjj-belt-tracking/">Belt and stripe tracking</MoreLink>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
              <span>Adult White–Black</span>
              <span aria-hidden="true">·</span>
              <span>Kids Gray–Green</span>
            </div>
          </div>
        </article>

        {/* 04. Professor tools & waivers (col-span-2) */}
        <article className="grid gap-8 overflow-hidden rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-8 md:grid-cols-2 lg:col-span-2">
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              04. Professor Tools, Waivers &amp; Families
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Replace front-desk clipboards with digital waivers that start from a template already filled in with your gym's name, address and state. Trial students sign online before their first class, parents manage kids under 16 from one login, and professors approve attendance and promotions in seconds.
            </p>
            <div className="flex flex-wrap gap-x-5">
              <MoreLink href="/bjj-gym-waivers/">More about waivers</MoreLink>
              <MoreLink href="/families/">Kids &amp; family accounts</MoreLink>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <ul className="space-y-3 border-t border-white/10 pt-6 text-sm text-zinc-300 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <CheckItem>Approve attendance after class, or fix the past 7 days</CheckItem>
              <CheckItem>Online trial waivers in your gym&rsquo;s logo and color</CheckItem>
              <CheckItem>Parents manage multiple children from a single login</CheckItem>
              <CheckItem>No social feeds, ads, or member-to-member chat</CheckItem>
            </ul>
          </div>
        </article>

        {/* 05. Technique videos, weekly focus & training tools (col-span-2) */}
        <article className="grid gap-8 overflow-hidden rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-8 md:grid-cols-2 lg:col-span-2">
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              05. Technique Library, Weekly Focus &amp; Round Timer
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Keep students studying what you actually teach on the mat—without distracting social feeds or leaderboards. Professors publish their own lesson library, set a weekly focus by track, maintain a custom gym glossary, and give members a built-in round timer.
            </p>
            <div className="flex flex-wrap gap-x-5">
              <MoreLink href="/branded-gym-app/">Explore member training tools</MoreLink>
              <MoreLink href="/bjj-round-timer/">Try free BJJ round timer</MoreLink>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <ul className="space-y-3 border-t border-white/10 pt-6 text-sm text-zinc-300 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <CheckItem>Weekly focus for the whole gym or by track (Gi, No-Gi, Women, Kids)</CheckItem>
              <CheckItem>Your professors&rsquo; technique video library &amp; illustrated self-defense stories</CheckItem>
              <CheckItem>Shared BJJ glossary plus your academy&rsquo;s own private terms</CheckItem>
              <CheckItem>Round timer with Tabata, EMOM, 30/30 templates &amp; custom gym presets</CheckItem>
            </ul>
          </div>
        </article>

        {/* 06. Branded app (col-span-1) */}
        <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-white">06. Your Branded Gym App</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Members download BJJ-US free and join with your invite code—instantly seeing your gym&rsquo;s name, logo, and colors with no App Store rebuild. Update branding anytime and support English, Portuguese, and Spanish speakers out of the box.
            </p>
          </div>
          <div className="mt-6 border-t border-white/10 pt-4">
            <p className="text-xs text-zinc-400">
              English, Portuguese &amp; Spanish live · Italian &amp; French coming
            </p>
            <MoreLink href="/branded-gym-app/">How your branded app works</MoreLink>
          </div>
        </article>
      </div>
    </section>
  )
}
