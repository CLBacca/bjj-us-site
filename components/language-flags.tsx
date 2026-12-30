import type { ReactNode } from "react"

import { HOME, type Lang } from "@/lib/i18n"

// The site's other two languages, as flags at the top right. On the English
// site: Brazil and Mexico. In Portuguese or Spanish, the US flag takes the
// place of the flag that was picked, to switch back.
const SHOWN: Record<Lang, Lang[]> = {
  en: ["pt", "es"],
  pt: ["en", "es"],
  es: ["pt", "en"],
}

const LABEL: Record<Lang, string> = {
  en: "View this site in English",
  pt: "Ver o site em português",
  es: "Ver el sitio en español",
}

// Drawn here: Windows doesn't show flag emoji.
const FLAG: Record<Lang, ReactNode> = {
  en: (
    <>
      <path fill="#fff" d="M0 0h28v20H0z" />
      <path stroke="#B22234" strokeWidth="1.54" d="M0 .77h28M0 3.85h28M0 6.92h28M0 10h28M0 13.08h28M0 16.15h28M0 19.23h28" />
      <path fill="#3C3B6E" d="M0 0h12.6v10.77H0z" />
      <path
        stroke="#fff"
        strokeWidth="1.1"
        strokeLinecap="round"
        d="M2 2h0M4.9 2h0M7.8 2h0M10.7 2h0M3.4 4.2h0M6.3 4.2h0M9.2 4.2h0M2 6.4h0M4.9 6.4h0M7.8 6.4h0M10.7 6.4h0M3.4 8.6h0M6.3 8.6h0M9.2 8.6h0"
      />
    </>
  ),
  pt: (
    <>
      <path fill="#009C3B" d="M0 0h28v20H0z" />
      <path fill="#FFDF00" d="M14 2.2 25.4 10 14 17.8 2.6 10z" />
      <circle cx="14" cy="10" r="4.6" fill="#002776" />
      <path fill="none" stroke="#fff" strokeWidth="1.1" d="M9.7 8.9c3.2-.6 6.3.4 8.5 2.8" />
    </>
  ),
  es: (
    <>
      <path fill="#fff" d="M0 0h28v20H0z" />
      <path fill="#006847" d="M0 0h9.33v20H0z" />
      <path fill="#CE1126" d="M18.67 0H28v20h-9.33z" />
      {/* The eagle on its cactus, over the wreath. Without it, this is Italy's flag. */}
      <path fill="none" stroke="#3F8F3A" strokeWidth="1.1" strokeLinecap="round" d="M10.8 10.6a3.3 3.3 0 0 0 6.4 0" />
      <path
        fill="#8C5A2B"
        d="M13.3 6.1c.9-.6 1.9-.3 2.2.5l.9.3-.8.4c0 .5.1.8.6 1.2.8.7 1 1.7.5 2.7l-1.3-.6-.4 1.3h-1.4l-.2-1.2-1.6.8c-.5-1.4-.1-2.7 1-3.4.5-.4.6-.8.5-1.3z"
      />
      <path stroke="#3F8F3A" strokeWidth="1" strokeLinecap="round" d="M12.7 12.4h2.8" />
    </>
  ),
}

export function LanguageFlags({ lang }: { lang: Lang }) {
  return (
    <ul className="flex shrink-0 items-center" data-language-flags="">
      {SHOWN[lang].map((to) => (
        <li key={to}>
          <a
            href={HOME[to]}
            lang={to}
            hrefLang={to}
            aria-label={LABEL[to]}
            title={LABEL[to]}
            className="flex h-10 w-9 items-center justify-center rounded-md transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[#E63946]"
          >
            <svg viewBox="0 0 28 20" width="26" height="18.57" aria-hidden="true" className="rounded-[3px] ring-1 ring-white/25">
              {FLAG[to]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
