"use client"

import { useEffect } from "react"

import { countEvent, visitSource, type SiteEvent } from "@/lib/site-stats"

// Links that count as an action, wherever they are on the site.
function linkEvent(href: string): SiteEvent | null {
  if (href.startsWith("https://cal.com/bjj-us")) return "DEMO"
  if (href.startsWith("https://apps.apple.com/")) return "APP_STORE"
  if (href.endsWith("/assets/bjj-waiver-template.docx")) return "WAIVER_DOWNLOAD"
  return null
}

// Once per page load: every link on the site is a full page load.
let counted = false

export function SiteStats() {
  useEffect(() => {
    const view = () => {
      if (counted) return
      counted = true
      countEvent("VIEW", visitSource())
    }
    // Chrome may load a page before it's opened: count it when it is.
    const early = (document as Document & { prerendering?: boolean }).prerendering
    if (early) document.addEventListener("prerenderingchange", view, { once: true })
    else view()

    const onClick = (e: MouseEvent) => {
      if (e.type === "auxclick" && e.button !== 1) return
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      const event = link && linkEvent(link.href)
      if (event) countEvent(event)
    }
    document.addEventListener("click", onClick)
    document.addEventListener("auxclick", onClick)
    return () => {
      document.removeEventListener("prerenderingchange", view)
      document.removeEventListener("click", onClick)
      document.removeEventListener("auxclick", onClick)
    }
  }, [])
  return null
}
