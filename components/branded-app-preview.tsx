"use client"

import { useState } from "react"
import { Award, Calendar, CheckCircle2, Clock, ShieldCheck, Users } from "lucide-react"

type PreviewLang = "en" | "pt" | "es"
type PreviewTab = "train" | "progress" | "family"

const COLOR_SWATCHES = [
  { name: "Crimson", hex: "#E63946" },
  { name: "Royal Blue", hex: "#2563EB" },
  { name: "Emerald", hex: "#10B981" },
  { name: "Gold", hex: "#D97706" },
  { name: "Violet", hex: "#7C3AED" },
]

const COPY: Record<
  PreviewLang,
  {
    tabs: Record<PreviewTab, string>
    nextClass: string
    className: string
    classTime: string
    checkIn: string
    checkedIn: string
    weeklyFocus: string
    focusTitle: string
    focusTrack: string
    timerLabel: string
    beltTitle: string
    beltRank: string
    daysLabel: string
    stripeNote: string
    waiverOk: string
    familyTitle: string
    parentRole: string
    childRole: string
    noAdsNote: string
  }
> = {
  en: {
    tabs: { train: "Train", progress: "Progress", family: "Family" },
    nextClass: "Next class · Today",
    className: "All-Levels Gi",
    classTime: "6:00 PM · Mat A",
    checkIn: "Check In",
    checkedIn: "Checked In · Confirmed",
    weeklyFocus: "Weekly Focus",
    focusTitle: "Half-Guard Underhook Sweeps",
    focusTrack: "Gi Track · 3 videos linked",
    timerLabel: "Round Timer · 5:00 / 1:00",
    beltTitle: "Belt & Stripe Progress",
    beltRank: "Blue Belt · 2 Stripes",
    daysLabel: "94 / 150 confirmed training days",
    stripeNote: "16 training days to next stripe guideline",
    waiverOk: "Digital waiver signed (v2)",
    familyTitle: "Family Switcher",
    parentRole: "Parent login · Adult Blue Belt",
    childRole: "Managed child (age 10) · Gray/White Belt",
    noAdsNote: "No ads · No social feed · Location stays on phone",
  },
  pt: {
    tabs: { train: "Treinar", progress: "Progresso", family: "Família" },
    nextClass: "Próxima aula · Hoje",
    className: "Gi Todos os Níveis",
    classTime: "18:00 · Tatame A",
    checkIn: "Fazer Check-In",
    checkedIn: "Check-In Confirmado",
    weeklyFocus: "Foco da Semana",
    focusTitle: "Raspagens de Meia-Guarda",
    focusTrack: "Trilha Gi · 3 vídeos",
    timerLabel: "Cronômetro · 5:00 / 1:00",
    beltTitle: "Progresso de Faixa",
    beltRank: "Faixa Azul · 2 Graus",
    daysLabel: "94 / 150 dias de treino confirmados",
    stripeNote: "16 dias de treino para o próximo grau",
    waiverOk: "Termo assinado (v2)",
    familyTitle: "Contas da Família",
    parentRole: "Login do responsável · Faixa Azul",
    childRole: "Criança (10 anos) · Faixa Cinza/Branca",
    noAdsNote: "Sem anúncios · Sem feed social · Localização só no celular",
  },
  es: {
    tabs: { train: "Entrenar", progress: "Progreso", family: "Familia" },
    nextClass: "Próxima clase · Hoy",
    className: "Gi Todos los Niveles",
    classTime: "6:00 PM · Tatami A",
    checkIn: "Hacer Check-In",
    checkedIn: "Check-In Confirmado",
    weeklyFocus: "Enfoque Semanal",
    focusTitle: "Raspados desde Media Guardia",
    focusTrack: "Programa Gi · 3 videos",
    timerLabel: "Temporizador · 5:00 / 1:00",
    beltTitle: "Progreso de Cinturón",
    beltRank: "Cinturón Azul · 2 Rayas",
    daysLabel: "94 / 150 días entrenados confirmados",
    stripeNote: "16 días para la próxima raya",
    waiverOk: "Exención firmada (v2)",
    familyTitle: "Cuentas Familiares",
    parentRole: "Cuenta de padre/madre · Cinturón Azul",
    childRole: "Menor (10 años) · Cinturón Gris/Blanco",
    noAdsNote: "Sin anuncios · Sin red social · Ubicación solo en tu teléfono",
  },
}

export function BrandedAppPreview() {
  const [gymName, setGymName] = useState("Iron Mat Jiu-Jitsu")
  const [accent, setAccent] = useState("#E63946")
  const [lang, setLang] = useState<PreviewLang>("en")
  const [tab, setTab] = useState<PreviewTab>("train")
  const [checkedIn, setCheckedIn] = useState(false)

  const displayName = gymName.trim() || "Your Academy"
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("")
  const c = COPY[lang]

  return (
    <section
      aria-labelledby="branded-preview-heading"
      className="my-10 rounded-2xl border border-white/10 bg-[#18181B] p-6 sm:p-8"
    >
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#E63946]">
          Interactive preview
        </p>
        <h2
          id="branded-preview-heading"
          className="mt-1 text-2xl font-bold tracking-tight text-white"
        >
          Preview your gym&rsquo;s branded app live
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Enter your academy name, pick your brand color, and switch languages to see what your members see after entering your invite code.
        </p>
      </div>

      <div className="grid items-start gap-8 md:grid-cols-2">
        {/* Controls */}
        <div className="space-y-5">
          <div>
            <label
              htmlFor="preview-gym-name"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Academy Name
            </label>
            <input
              id="preview-gym-name"
              type="text"
              maxLength={36}
              value={gymName}
              onChange={(e) => setGymName(e.target.value)}
              placeholder="Your Academy Name"
              className="h-10 w-full rounded-lg border border-white/15 bg-[#0E0E11] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#E63946] focus:outline-none"
            />
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium text-zinc-300">
              Brand Color
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {COLOR_SWATCHES.map((s) => (
                <button
                  key={s.hex}
                  type="button"
                  onClick={() => setAccent(s.hex)}
                  aria-label={`Select ${s.name} color`}
                  className={`h-8 w-8 rounded-full border-2 transition-transform cursor-pointer ${
                    accent.toLowerCase() === s.hex.toLowerCase()
                      ? "scale-110 border-white"
                      : "border-white/20 hover:scale-105"
                  }`}
                  style={{ backgroundColor: s.hex }}
                />
              ))}
              <label className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0E0E11] px-2.5 py-1 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="color"
                  value={accent}
                  onChange={(e) => setAccent(e.target.value)}
                  aria-label="Pick custom brand color"
                  className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="font-[family-name:var(--font-mono)] uppercase">{accent}</span>
              </label>
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium text-zinc-300">
              Member Language
            </span>
            <div className="inline-flex rounded-lg border border-white/10 bg-[#0E0E11] p-1">
              {(
                [
                  ["en", "English"],
                  ["pt", "Português"],
                  ["es", "Español"],
                ] as const
              ).map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    lang === code ? "bg-white/15 text-white" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <p className="rounded-xl border border-white/10 bg-[#0E0E11] p-3.5 text-xs leading-relaxed text-zinc-400">
            Change your name, logo, or brand color anytime on <strong className="text-zinc-200">admin.bjj-us.com</strong>—every member sees the update immediately with no App Store review or extra fee.
          </p>
        </div>

        {/* Phone mockup */}
        <div className="mx-auto w-full max-w-[320px] rounded-[2rem] border border-white/15 bg-[#0E0E11] p-4 shadow-2xl">
          {/* Branded header */}
          <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-[family-name:var(--font-display)] text-sm font-bold text-white"
              style={{ backgroundColor: accent }}
              aria-hidden="true"
            >
              {initials || "BJ"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wide text-white">
                {displayName}
              </p>
              <p className="text-[11px] text-zinc-400">Member App · {lang.toUpperCase()}</p>
            </div>
          </div>

          {/* Screen body */}
          <div className="mt-4 min-h-[250px] space-y-3">
            {tab === "train" && (
              <>
                <div className="rounded-xl border border-white/10 bg-[#18181B] p-3.5">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {c.nextClass}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white">{c.className}</p>
                  <p className="text-xs text-zinc-400">{c.classTime}</p>
                  <button
                    type="button"
                    onClick={() => setCheckedIn((v) => !v)}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
                    style={{ backgroundColor: checkedIn ? "#15803D" : accent }}
                  >
                    {checkedIn && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                    {checkedIn ? c.checkedIn : c.checkIn}
                  </button>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#18181B] p-3.5">
                  <p
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: accent }}
                  >
                    {c.weeklyFocus}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">{c.focusTitle}</p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">{c.focusTrack}</p>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#18181B] px-3.5 py-2.5 text-xs text-zinc-200">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5" style={{ color: accent }} aria-hidden="true" />
                    {c.timerLabel}
                  </span>
                </div>
              </>
            )}

            {tab === "progress" && (
              <>
                <div className="rounded-xl border border-white/10 bg-[#18181B] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Award className="h-4 w-4" style={{ color: accent }} aria-hidden="true" />
                    {c.beltTitle}
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex h-4 w-20 overflow-hidden rounded-[2px] bg-blue-600">
                      <div className="flex-1" />
                      <div className="flex w-6 items-center justify-end gap-0.5 bg-zinc-950 px-1">
                        <span className="h-full w-[2px] bg-white" />
                        <span className="h-full w-[2px] bg-white" />
                      </div>
                    </div>
                    <span className="text-xs font-medium text-zinc-200">{c.beltRank}</span>
                  </div>
                  <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] text-zinc-300">
                    {c.daysLabel}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className="h-full rounded-full"
                      style={{ width: "63%", backgroundColor: accent }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-zinc-400">{c.stripeNote}</p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#18181B] px-3.5 py-3 text-xs text-zinc-300">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  {c.waiverOk}
                </div>
              </>
            )}

            {tab === "family" && (
              <>
                <div className="rounded-xl border border-white/10 bg-[#18181B] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Users className="h-4 w-4" style={{ color: accent }} aria-hidden="true" />
                    {c.familyTitle}
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="rounded-lg border border-white/15 bg-[#0E0E11] px-3 py-2">
                      <p className="text-xs font-semibold text-white">Alex Rivera</p>
                      <p className="text-[11px] text-zinc-400">{c.parentRole}</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#0E0E11] px-3 py-2">
                      <p className="text-xs font-semibold text-white">Leo Rivera</p>
                      <p className="text-[11px] text-zinc-400">{c.childRole}</p>
                    </div>
                  </div>
                </div>
                <p className="px-1 text-center text-[11px] text-zinc-500">{c.noAdsNote}</p>
              </>
            )}
          </div>

          {/* Bottom tab bar */}
          <div className="mt-4 grid grid-cols-3 gap-1 border-t border-white/10 pt-3">
            {(["train", "progress", "family"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className="rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                style={
                  tab === key
                    ? { backgroundColor: `${accent}26`, color: "#ffffff" }
                    : { color: "#a1a1aa" }
                }
              >
                {c.tabs[key]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
