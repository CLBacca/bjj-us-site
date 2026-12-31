import { HOME, type Lang } from "@/lib/i18n"

// The site's other two languages, as text links at the top right (not flags:
// a language isn't one country). On the English site: Português and Español.
// In Portuguese or Spanish, English takes the place of the language picked.
// Shown as the codes PT, ES and EN on every screen size.
const SHOWN: Record<Lang, Lang[]> = {
  en: ["pt", "es"],
  pt: ["en", "es"],
  es: ["pt", "en"],
}

const NAME: Record<Lang, { short: string; label: string }> = {
  en: { short: "EN", label: "View this site in English" },
  pt: { short: "PT", label: "Ver o site em português" },
  es: { short: "ES", label: "Ver el sitio en español" },
}

export function LanguageLinks({ lang }: { lang: Lang }) {
  return (
    <ul className="flex shrink-0 items-center gap-1" data-language-links="">
      {SHOWN[lang].map((to) => (
        <li key={to}>
          <a
            href={HOME[to]}
            lang={to}
            hrefLang={to}
            title={NAME[to].label}
            className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#E63946]"
          >
            {NAME[to].short}
          </a>
        </li>
      ))}
    </ul>
  )
}
