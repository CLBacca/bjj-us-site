// The menu, footer and trial form in the site's three languages. The English
// site has every page; /pt/ and /es/ are one full page each, so their menus
// point to that page's own sections.
export type Lang = "en" | "pt" | "es"

export const HOME: Record<Lang, string> = { en: "/", pt: "/pt/", es: "/es/" }

const FEATURE_LINKS = [
  { href: "/bjj-attendance-app/", label: "Attendance & Check-In" },
  { href: "/bjj-belt-tracking/", label: "Belt & Stripe Tracking" },
  { href: "/bjj-gym-billing/", label: "Zero-Markup Payments" },
  { href: "/bjj-membership-dues/", label: "Membership Dues (Soon)" },
  { href: "/bjj-gym-waivers/", label: "Digital Waivers" },
  { href: "/branded-gym-app/", label: "Branded Gym App" },
  { href: "/bjj-round-timer/", label: "Free BJJ Round Timer" },
  { href: "/families/", label: "Kids & Families" },
]

type Link = { href: string; label: string }

export const NAV: Record<
  Lang,
  {
    home: string
    primary: string
    mobile: string
    features: string
    // The menu that opens under "Features": English only.
    featureLinks: Link[]
    featuresHref: string
    links: Link[]
    demo: string
    trial: string
    openMenu: string
    closeMenu: string
  }
> = {
  en: {
    home: "BJJ-US home",
    primary: "Primary navigation",
    mobile: "Mobile navigation",
    features: "Features",
    featureLinks: FEATURE_LINKS,
    featuresHref: "/#features",
    links: [
      { href: "/compare/", label: "Compare" },
      { href: "/#mat-sandbox", label: "Demo" },
      { href: "/#faq", label: "FAQ" },
      { href: "/support/", label: "Support" },
    ],
    demo: "Book a Demo",
    trial: "Start Trial",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  pt: {
    home: "Página inicial do BJJ-US",
    primary: "Menu principal",
    mobile: "Menu",
    features: "Recursos",
    featureLinks: [],
    featuresHref: "#recursos",
    links: [{ href: "#perguntas", label: "Perguntas frequentes" }],
    demo: "Agendar demonstração",
    trial: "Teste grátis",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  es: {
    home: "Página de inicio de BJJ-US",
    primary: "Menú principal",
    mobile: "Menú",
    features: "Funciones",
    featureLinks: [],
    featuresHref: "#funciones",
    links: [{ href: "#preguntas", label: "Preguntas frecuentes" }],
    demo: "Agendar demostración",
    trial: "Prueba gratis",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
}

export const FOOTER: Record<
  Lang,
  { tagline: string; appStore: string; features: string; help: string; helpLinks: Link[] }
> = {
  en: {
    tagline: "Built for US Brazilian Jiu-Jitsu academies · US-hosted data",
    appStore: "Download on the App Store",
    features: "Features",
    help: "Help",
    helpLinks: [
      { href: "/support/", label: "Support" },
      { href: "/privacy/", label: "Privacy" },
      { href: "/terms/", label: "Terms" },
      { href: "/pt/", label: "Português" },
      { href: "/es/", label: "Español" },
    ],
  },
  pt: {
    tagline: "Feito para academias de Jiu-Jitsu nos EUA · Dados hospedados nos EUA",
    appStore: "Baixar na App Store",
    features: "Recursos (em inglês)",
    help: "Ajuda (em inglês)",
    helpLinks: [
      { href: "/support/", label: "Suporte" },
      { href: "/privacy/", label: "Privacidade" },
      { href: "/terms/", label: "Termos de uso" },
      { href: "/", label: "English" },
      { href: "/es/", label: "Español" },
    ],
  },
  es: {
    tagline: "Hecho para academias de Jiu-Jitsu en EE. UU. · Datos alojados en EE. UU.",
    appStore: "Descargar en el App Store",
    features: "Funciones (en inglés)",
    help: "Ayuda (en inglés)",
    helpLinks: [
      { href: "/support/", label: "Soporte" },
      { href: "/privacy/", label: "Privacidad" },
      { href: "/terms/", label: "Términos de uso" },
      { href: "/", label: "English" },
      { href: "/pt/", label: "Português" },
    ],
  },
}
