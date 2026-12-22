/**
 * PrankSims event tracking (GA4, sent with gtag, no Tag Manager needed).
 *
 * trackPrank() is safe to call from anywhere: it does nothing unless analytics
 * is allowed, and it never sends anything typed by the visitor.
 *
 * Events:
 *   prank_start          a prank screen opened
 *   prank_engaged        still on the same prank 10 seconds later
 *   prank_exit           viewer left with Esc/Q/exiting fullscreen (duration_s). Closing the tab is NOT seen.
 *   prank_next           picked "Try another" after a prank (exploring, not a replay)
 *   prank_share_attempt  opened a share route such as WhatsApp (share_method). A click is not proof it was sent.
 *   prank_link_copy      link or hidden link copied (share_method)
 *   prank_error          a screen crashed (error_code = error name only)
 *   prank_env            3 s into a prank: fullscreen yes/no, audio allowed yes/no, touch device yes/no
 *   prank_permission     a screen asked for the camera: permission + result (granted, denied, unsupported)
 *   prank_milestone      a screen reached a stage worth counting (milestone), e.g. Focus acts
 *   prank_launch_click   Launch pressed on a card or guide page (launch_source)
 *   prank_setup_start    "Set up on this device" started (delay_s)
 *   support_click        the Ko-fi button was clicked (placement). prank_name is "pranksims_site".
 *   support_popup        the support popup was shown or dismissed (result)
 *   search_miss          a header search found nothing (search_term, only a short harmless term)
 *   surprise_click       "Surprise me" pressed (placement)
 * prank_name is the screen slug exactly as in the URL (e.g. minecraft-update).
 */

export type PrankAction =
  | "prank_start" | "prank_engaged" | "prank_exit" | "prank_next"
  | "prank_share_attempt" | "prank_link_copy" | "prank_error"
  | "prank_env" | "prank_permission" | "prank_milestone" | "prank_launch_click" | "prank_setup_start"
  | "support_click" | "support_popup" | "search_miss" | "surprise_click"
  | "reveal_shown" | "reveal_send_click"

export interface PrankDetails {
  prank_name: string
  prank_category?: string
  share_method?: string
  duration_s?: number
  error_code?: string
  exit_method?: "esc" | "q" | "fullscreen" | "button"
  placement?: string
  result?: string
  permission?: string
  milestone?: string
  launch_source?: string
  search_term?: string
  fullscreen?: "yes" | "no"
  audio_unlocked?: "yes" | "no"
  touch?: "yes" | "no"
  delay_s?: number
}

/** Events that are about the site itself, not one prank. */
export const SITE = "pranksims_site"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    __pkGA?: boolean
  }
}

let ready = false
let blocked = false
const pending: { action: PrankAction; d: PrankDetails }[] = []

/** Called by <AnalyticsConsent /> once GA is initialised. */
export function gaReady() {
  ready = true
  blocked = false
  // Events queued while waiting for the region check / script are kept until analytics
  // is definitely on (sent here) or definitely off (dropped in gaBlocked).
  while (pending.length) {
    const e = pending.shift()!
    void send(e.action, e.d)
  }
}

/** Called when analytics is not allowed. Drops anything waiting. */
export function gaBlocked() {
  ready = false
  blocked = true
  pending.length = 0
}

async function send(action: PrankAction, d: PrankDetails) {
  let category = d.prank_category
  if (!category && d.prank_name && d.prank_name !== "pranksims_site" && d.prank_name !== "unknown") {
    try {
      // Loaded only when an event is actually sent, so prank pages stay small.
      const { SCREENS } = await import("@/lib/screens")
      category = SCREENS.find((s) => s.slug === d.prank_name)?.category
    } catch { /* category is optional */ }
  }
  if (!ready) return // analytics was switched off while the category was loading
  window.gtag?.("event", action, { ...d, ...(category ? { prank_category: category } : {}) })
}

export function trackPrank(action: PrankAction, d: PrankDetails) {
  if (typeof window === "undefined" || !d.prank_name?.trim()) return
  if (ready) void send(action, d)
  else if (!blocked) {
    pending.push({ action, d })
    if (pending.length > 20) pending.shift()
  }
}

/** Slug of the prank page we are on (/screens/<slug>), or "" elsewhere. */
export const currentPrankSlug = () => (typeof location === "undefined" ? "" : location.pathname.split("/")[2] ?? "")
