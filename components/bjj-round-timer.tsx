"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react"

interface TimerPreset {
  name: string
  work: number
  rest: number
  rounds: number | null
  accent?: string
}

const PRESET_GROUPS: { group: string; presets: TimerPreset[] }[] = [
  {
    group: "Rolling",
    presets: [
      { name: "Live Roll · 5 min", work: 300, rest: 60, rounds: null },
      { name: "Positional · 3 min", work: 180, rest: 30, rounds: null },
      { name: "Shark Tank · 90 s", work: 90, rest: 15, rounds: null },
    ],
  },
  {
    group: "Competition",
    presets: [
      { name: "White / Kids · 4 min", work: 240, rest: 60, rounds: null },
      { name: "White Adult · 5 min", work: 300, rest: 60, rounds: null },
      { name: "Blue Belt · 6 min", work: 360, rest: 60, rounds: null, accent: "#2563EB" },
      { name: "Purple Belt · 7 min", work: 420, rest: 60, rounds: null, accent: "#7E22CE" },
      { name: "Brown Belt · 8 min", work: 480, rest: 60, rounds: null, accent: "#92400E" },
      { name: "Black Belt · 10 min", work: 600, rest: 60, rounds: null, accent: "#E63946" },
    ],
  },
  {
    group: "Conditioning",
    presets: [
      { name: "Tabata · 20/10 × 8", work: 20, rest: 10, rounds: 8 },
      { name: "30 on / 30 off × 10", work: 30, rest: 30, rounds: 10 },
      { name: "40 on / 20 off × 8", work: 40, rest: 20, rounds: 8 },
      { name: "EMOM · 1 min × 10", work: 60, rest: 0, rounds: 10 },
    ],
  },
  {
    group: "Drilling & Mobility",
    presets: [
      { name: "Drill & Switch · 2 min", work: 120, rest: 0, rounds: null },
      { name: "Drill Reps · 1 min", work: 60, rest: 15, rounds: 6 },
      { name: "Mobility Holds · 30 s", work: 30, rest: 10, rounds: 8 },
      { name: "Breathing · 4 min", work: 240, rest: 0, rounds: 1 },
    ],
  },
]

const PREP_SEC = 5
const WARN_SEC = 30
const FINAL_SEC = 10

type Segment = "prep" | "work" | "rest"
type Status = "idle" | "running" | "paused" | "done"
type Phase = "idle" | "prep" | "work" | "warning" | "final" | "rest" | "done"

interface TimerState {
  status: Status
  seg: Segment
  round: number
  endsAt: number | null
  leftMs: number
  warned30: boolean
  warned10: boolean
  beepedSec: number | null
}

const PHASE_META: Record<Phase, { label: string; bg: string; ring: string; badge: string }> = {
  idle: {
    label: "Ready",
    bg: "bg-[#18181B]",
    ring: "border-white/10",
    badge: "text-zinc-400",
  },
  prep: {
    label: "Get Ready",
    bg: "bg-amber-950/60",
    ring: "border-amber-400/50",
    badge: "text-amber-300",
  },
  work: {
    label: "Work",
    bg: "bg-emerald-950/60",
    ring: "border-emerald-400/50",
    badge: "text-emerald-300",
  },
  warning: {
    label: "Last 30 Seconds",
    bg: "bg-amber-950/75",
    ring: "border-amber-400/70",
    badge: "text-amber-300",
  },
  final: {
    label: "Last 10 Seconds",
    bg: "bg-red-950/85",
    ring: "border-[#E63946]",
    badge: "text-red-300",
  },
  rest: {
    label: "Rest",
    bg: "bg-rose-950/70",
    ring: "border-rose-400/50",
    badge: "text-rose-300",
  },
  done: {
    label: "Done — Oss!",
    bg: "bg-emerald-950/70",
    ring: "border-emerald-400/60",
    badge: "text-emerald-300",
  },
}

function formatClock(totalSeconds: number) {
  const s = Math.max(0, totalSeconds)
  const mins = Math.floor(s / 60)
  const secs = s % 60
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`
}

function createAudioCue() {
  let ctx: AudioContext | null = null
  const getCtx = () => {
    if (typeof window === "undefined") return null
    if (!ctx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (Ctor) ctx = new Ctor()
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {})
    }
    return ctx
  }

  const tone = (freq: number, duration: number, type: OscillatorType, gainVal: number, delay = 0) => {
    const c = getCtx()
    if (!c) return
    const now = c.currentTime + delay
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
    osc.connect(gain)
    gain.connect(c.destination)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  return {
    bellStart() {
      // Classic boxing / BJJ ring bell double strike
      tone(880, 0.55, "triangle", 0.35, 0)
      tone(1320, 0.45, "sine", 0.18, 0)
      tone(880, 0.65, "triangle", 0.32, 0.22)
    },
    bellEnd() {
      tone(660, 0.7, "sawtooth", 0.22, 0)
      tone(440, 0.7, "triangle", 0.28, 0)
    },
    warn() {
      tone(740, 0.14, "sine", 0.2, 0)
      tone(740, 0.14, "sine", 0.2, 0.2)
    },
    pip() {
      tone(587, 0.09, "sine", 0.18, 0)
    },
  }
}

export function BjjRoundTimer() {
  const [selectedName, setSelectedName] = useState("Live Roll · 5 min")
  const [workSec, setWorkSec] = useState(300)
  const [restSec, setRestSec] = useState(60)
  const [rounds, setRounds] = useState<number | null>(null)
  const [muted, setMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [nowMs, setNowMs] = useState(() => Date.now())

  const [state, setState] = useState<TimerState>({
    status: "idle",
    seg: "work",
    round: 1,
    endsAt: null,
    leftMs: 300 * 1000,
    warned30: false,
    warned10: false,
    beepedSec: null,
  })

  const stageRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<ReturnType<typeof createAudioCue> | null>(null)
  const mutedRef = useRef(muted)
  mutedRef.current = muted

  const play = useCallback((kind: "start" | "end" | "warn" | "pip") => {
    if (mutedRef.current) return
    if (!audioRef.current) audioRef.current = createAudioCue()
    if (kind === "start") audioRef.current.bellStart()
    else if (kind === "end") audioRef.current.bellEnd()
    else if (kind === "warn") audioRef.current.warn()
    else audioRef.current.pip()
  }, [])

  const applyPreset = (p: TimerPreset) => {
    setSelectedName(p.name)
    setWorkSec(p.work)
    setRestSec(p.rest)
    setRounds(p.rounds)
    setState({
      status: "idle",
      seg: "work",
      round: 1,
      endsAt: null,
      leftMs: p.work * 1000,
      warned30: false,
      warned10: false,
      beepedSec: null,
    })
  }

  const updateCustom = (nextWork: number, nextRest: number, nextRounds: number | null) => {
    const w = Math.max(10, Math.min(1800, nextWork))
    const r = Math.max(0, Math.min(600, nextRest))
    setSelectedName("Custom")
    setWorkSec(w)
    setRestSec(r)
    setRounds(nextRounds)
    setState({
      status: "idle",
      seg: "work",
      round: 1,
      endsAt: null,
      leftMs: w * 1000,
      warned30: false,
      warned10: false,
      beepedSec: null,
    })
  }

  const toggleRun = useCallback(() => {
    const now = Date.now()
    setNowMs(now)
    setState((prev) => {
      if (prev.status === "running" && prev.endsAt !== null) {
        return {
          ...prev,
          status: "paused",
          endsAt: null,
          leftMs: Math.max(0, prev.endsAt - now),
        }
      }
      if (prev.status === "paused") {
        if (prev.seg === "work") play("start")
        return {
          ...prev,
          status: "running",
          endsAt: now + prev.leftMs,
        }
      }
      // Fresh start: 5-second prep countdown
      return {
        status: "running",
        seg: "prep",
        round: 1,
        endsAt: now + PREP_SEC * 1000,
        leftMs: PREP_SEC * 1000,
        warned30: false,
        warned10: false,
        beepedSec: null,
      }
    })
  }, [play])

  const resetTimer = useCallback(() => {
    setState({
      status: "idle",
      seg: "work",
      round: 1,
      endsAt: null,
      leftMs: workSec * 1000,
      warned30: false,
      warned10: false,
      beepedSec: null,
    })
  }, [workSec])

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === "undefined") return
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen()
      } else if (document.fullscreenElement) {
        await document.exitFullscreen()
      }
    } catch {
      // Fullscreen unavailable in some mobile browsers
    }
  }, [])

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener("fullscreenchange", onFs)
    return () => document.removeEventListener("fullscreenchange", onFs)
  }, [])

  // Keyboard shortcuts when not typing in an input
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return
      if (e.code === "Space") {
        e.preventDefault()
        toggleRun()
      } else if (e.key === "r" || e.key === "R") {
        resetTimer()
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [toggleRun, resetTimer, toggleFullscreen])

  // Wall-clock tick loop
  useEffect(() => {
    if (state.status !== "running") return
    const id = window.setInterval(() => {
      const now = Date.now()
      setNowMs(now)
      setState((prev) => {
        if (prev.status !== "running" || prev.endsAt === null) return prev
        const remaining = prev.endsAt - now

        if (remaining > 0) {
          const secs = Math.ceil(remaining / 1000)
          let next = prev
          if (prev.seg === "work") {
            if (workSec > WARN_SEC && !prev.warned30 && remaining <= WARN_SEC * 1000) {
              play("warn")
              next = { ...next, warned30: true }
            }
            if (workSec > 20 && !next.warned10 && remaining <= FINAL_SEC * 1000) {
              play("warn")
              next = { ...next, warned10: true }
            }
          } else if (secs <= 3 && secs >= 1 && prev.beepedSec !== secs) {
            play("pip")
            next = { ...next, beepedSec: secs }
          }
          return next
        }

        // Segment ended: transition cleanly
        if (prev.seg === "prep") {
          play("start")
          return {
            ...prev,
            seg: "work",
            endsAt: now + workSec * 1000,
            leftMs: workSec * 1000,
            warned30: false,
            warned10: false,
            beepedSec: null,
          }
        }
        if (prev.seg === "work") {
          play("end")
          if (rounds !== null && prev.round >= rounds) {
            return {
              ...prev,
              status: "done",
              endsAt: null,
              leftMs: 0,
            }
          }
          if (restSec > 0) {
            return {
              ...prev,
              seg: "rest",
              endsAt: now + restSec * 1000,
              leftMs: restSec * 1000,
              warned30: false,
              warned10: false,
              beepedSec: null,
            }
          }
          play("start")
          return {
            ...prev,
            seg: "work",
            round: prev.round + 1,
            endsAt: now + workSec * 1000,
            leftMs: workSec * 1000,
            warned30: false,
            warned10: false,
            beepedSec: null,
          }
        }
        // Rest finished -> next work round
        play("start")
        return {
          ...prev,
          seg: "work",
          round: prev.round + 1,
          endsAt: now + workSec * 1000,
          leftMs: workSec * 1000,
          warned30: false,
          warned10: false,
          beepedSec: null,
        }
      })
    }, 100)
    return () => window.clearInterval(id)
  }, [state.status, workSec, restSec, rounds, play])

  const msLeft =
    state.status === "running" && state.endsAt !== null
      ? Math.max(0, state.endsAt - nowMs)
      : state.leftMs
  const secsLeft = Math.ceil(msLeft / 1000)

  let phase: Phase = "idle"
  if (state.status === "idle") phase = "idle"
  else if (state.status === "done") phase = "done"
  else if (state.seg === "prep") phase = "prep"
  else if (state.seg === "rest") phase = "rest"
  else if (workSec > FINAL_SEC && msLeft <= FINAL_SEC * 1000) phase = "final"
  else if (workSec > WARN_SEC && msLeft <= WARN_SEC * 1000) phase = "warning"
  else phase = "work"

  const meta = PHASE_META[phase]

  return (
    <div className="space-y-8">
      {/* Main clock stage (supports fullscreen on gym TVs) */}
      <div
        ref={stageRef}
        className={`flex flex-col justify-between rounded-2xl border transition-colors duration-300 ${meta.bg} ${meta.ring} ${
          isFullscreen ? "min-h-screen justify-between p-10 sm:p-16" : "p-6 sm:p-10"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`text-xs font-bold uppercase tracking-widest ${meta.badge}`}>
              {meta.label}
            </span>
            <span className="text-xs text-zinc-400">·</span>
            <span className="text-xs font-medium text-zinc-300">{selectedName}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-zinc-200 tabular-nums">
              Round {state.round}
              {rounds !== null ? ` / ${rounds}` : " · ∞"}
            </span>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute bells" : "Mute bells"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/30 text-zinc-300 transition-colors hover:text-white cursor-pointer"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit full screen" : "Full screen for gym TV"}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-black/30 px-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Exit
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  TV Full Screen
                </>
              )}
            </button>
          </div>
        </div>

        <div className="my-8 text-center sm:my-12">
          <div
            role="timer"
            aria-live="off"
            className={`font-[family-name:var(--font-display)] font-bold tracking-tight text-white tabular-nums leading-none ${
              isFullscreen
                ? "text-[24vw] sm:text-[20vw]"
                : "text-7xl sm:text-9xl"
            }`}
          >
            {phase === "prep" ? secsLeft : formatClock(secsLeft)}
          </div>
          <p className="mt-4 text-xs text-zinc-400">
            Work {formatClock(workSec)} · Rest {restSec > 0 ? formatClock(restSec) : "None"} ·{" "}
            {rounds === null ? "Continuous rounds" : `${rounds} rounds`}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={toggleRun}
            className="inline-flex h-12 min-w-[148px] items-center justify-center gap-2 rounded-xl bg-[#E63946] px-6 text-sm font-semibold text-white transition hover:bg-[#B42332] cursor-pointer"
          >
            {state.status === "running" ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                {state.status === "paused" ? "Resume" : "Start Round"}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={resetTimer}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-black/30 px-5 text-sm font-semibold text-zinc-200 transition hover:border-white/30 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="mt-5 text-center text-[11px] text-zinc-500">
          Shortcuts: <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-zinc-300">Space</kbd> Start/Pause ·{" "}
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-zinc-300">R</kbd> Reset ·{" "}
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-zinc-300">F</kbd> Full Screen
        </p>
      </div>

      {/* Custom controls */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#18181B] p-5 sm:grid-cols-3">
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0E0E11] px-4 py-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Work</p>
            <p className="font-[family-name:var(--font-mono)] text-base font-semibold text-white tabular-nums">
              {formatClock(workSec)}
            </p>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateCustom(workSec - 30, restSec, rounds)}
              className="h-8 w-9 rounded-lg border border-white/15 text-xs font-semibold text-zinc-200 hover:bg-white/5 cursor-pointer"
            >
              -30s
            </button>
            <button
              type="button"
              onClick={() => updateCustom(workSec + 30, restSec, rounds)}
              className="h-8 w-9 rounded-lg border border-white/15 text-xs font-semibold text-zinc-200 hover:bg-white/5 cursor-pointer"
            >
              +30s
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0E0E11] px-4 py-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Rest</p>
            <p className="font-[family-name:var(--font-mono)] text-base font-semibold text-white tabular-nums">
              {restSec === 0 ? "0:00" : formatClock(restSec)}
            </p>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateCustom(workSec, restSec - 15, rounds)}
              className="h-8 w-9 rounded-lg border border-white/15 text-xs font-semibold text-zinc-200 hover:bg-white/5 cursor-pointer"
            >
              -15s
            </button>
            <button
              type="button"
              onClick={() => updateCustom(workSec, restSec + 15, rounds)}
              className="h-8 w-9 rounded-lg border border-white/15 text-xs font-semibold text-zinc-200 hover:bg-white/5 cursor-pointer"
            >
              +15s
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0E0E11] px-4 py-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-zinc-500">Rounds</p>
            <p className="font-[family-name:var(--font-mono)] text-base font-semibold text-white tabular-nums">
              {rounds === null ? "Continuous" : rounds}
            </p>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateCustom(workSec, restSec, rounds === null ? 6 : Math.max(1, rounds - 1))}
              className="h-8 w-8 rounded-lg border border-white/15 text-xs font-semibold text-zinc-200 hover:bg-white/5 cursor-pointer"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => updateCustom(workSec, restSec, rounds === null ? 6 : rounds + 1)}
              className="h-8 w-8 rounded-lg border border-white/15 text-xs font-semibold text-zinc-200 hover:bg-white/5 cursor-pointer"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => updateCustom(workSec, restSec, null)}
              title="Continuous rounds"
              className={`h-8 rounded-lg border px-2 text-xs font-semibold cursor-pointer ${
                rounds === null
                  ? "border-[#E63946] bg-[#E63946]/20 text-white"
                  : "border-white/15 text-zinc-300 hover:bg-white/5"
              }`}
            >
              ∞
            </button>
          </div>
        </div>
      </div>

      {/* Presets grid */}
      <div className="space-y-5">
        {PRESET_GROUPS.map(({ group, presets }) => (
          <div key={group}>
            <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {group}
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {presets.map((p) => {
                const active = selectedName === p.name
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className={`rounded-xl border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#E63946] bg-[#E63946]/15 text-white"
                        : "border-white/10 bg-[#18181B] text-zinc-200 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {p.accent && (
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/30"
                          style={{ backgroundColor: p.accent }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-xs font-semibold">{p.name}</span>
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] text-zinc-400 tabular-nums">
                      {formatClock(p.work)} work · {p.rest > 0 ? `${formatClock(p.rest)} rest` : "no rest"}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
