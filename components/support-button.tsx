"use client"

import { Coffee } from "lucide-react"
import { SITE, trackPrank } from "@/lib/track"
import "@/components/cyber.css"

/** Where donations go (Ko-fi). */
export const SUPPORT_URL = "https://ko-fi.com/pranksims"

const LABEL = "Buy me a prank"

/** Opens Ko-fi in a new tab. Same pink button everywhere; `size` only changes how big it is. */
export function SupportLink({ size = "md", label = LABEL, className = "", onClick, placement = "page" }: { size?: "sm" | "md" | "lg"; label?: string; className?: string; onClick?: () => void; placement?: string }) {
  return (
    <a
      href={SUPPORT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => { trackPrank("support_click", { prank_name: SITE, placement }); onClick?.() }}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-pink-500 font-semibold text-white shadow-[0_0_18px_rgba(236,72,153,.45)] transition-all hover:bg-pink-600 hover:shadow-[0_0_26px_rgba(236,72,153,.7)] ${size === "sm" ? "px-3 py-2 text-sm" : size === "lg" ? "px-7 py-3 text-base" : "px-5 py-2"} ${className}`}
    >
      <Coffee className={size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]"} aria-hidden="true" />
      <span>{label}</span>
    </a>
  )
}

/** The full call-to-action block: a line of text and the button. Used in the footer and at the end of pages. */
export function SupportButton({ className = "my-8", placement = "page" }: { className?: string; placement?: string }) {
  return (
    <div className={`text-center ${className}`}>
      <p className="mb-3 text-sm opacity-80">Enjoyed the chaos? Help keep PrankSims free and ad-free.</p>
      <SupportLink placement={placement} />
    </div>
  )
}

/** A proper donation card. `slim` is a one-line strip for the middle of pages; `full` closes a page. */
export function SupportCard({ className = "my-10", placement = "page", variant = "full" }: { className?: string; placement?: string; variant?: "full" | "slim" }) {
  if (variant === "slim") {
    return (
      <div className={`cyv cy-card flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pink-400/40 bg-zinc-900/60 px-4 py-3 ${className}`}>
        <p className="text-sm text-zinc-200"><span className="font-semibold text-white">Free, no ads, made by one person.</span> Hosting costs about $20 a month and tips cover it.</p>
        <SupportLink size="sm" placement={placement} />
      </div>
    )
  }
  return (
    <div className={`cyv cy-card mx-auto max-w-2xl rounded-2xl border border-pink-400/50 bg-zinc-900/60 p-6 text-center shadow-[0_0_40px_rgba(236,72,153,.15)] md:p-8 ${className}`}>
      <p className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-white md:text-2xl">Keep PrankSims free and ad-free</p>
      <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-300 md:text-base">I make these on my own. Hosting costs about $20 a month, and if tips don't cover it the site goes down. Over 10,000 people use it every month, so if just a few of you leave $3, it stays free for everyone.</p>
      <SupportLink size="lg" className="mt-5" placement={placement} />
      <p className="mt-3 text-xs text-zinc-400">Secure checkout on Ko-fi. Thank you.</p>
    </div>
  )
}
