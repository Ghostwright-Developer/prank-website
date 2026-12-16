"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cleanCustomText } from "@/components/prank-kit"
import { trackPrank } from "@/lib/track"

const SCREENS = [
  { slug: "ransom-note", name: "Ransom note in Notepad" },
  { slug: "wannacry", name: "WannaCry window" },
  { slug: "bad-rabbit", name: "Bad Rabbit boot note" },
  { slug: "jigsaw", name: "Jigsaw countdown" },
]

export function TrainerForm() {
  const [slug, setSlug] = useState("ransom-note")
  const [msg, setMsg] = useState("")
  const [drill, setDrill] = useState(true)
  const [copied, setCopied] = useState(false)

  const url = () => {
    const q = new URLSearchParams()
    if (cleanCustomText(msg)) q.set("t", cleanCustomText(msg))
    if (drill) q.set("drill", "1")
    const qs = q.toString()
    return `https://www.pranksims.com/screens/${slug}${qs ? `?${qs}` : ""}`
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(url()); setCopied(true); trackPrank("prank_link_copy", { prank_name: slug, share_method: "trainer_form" }); setTimeout(() => setCopied(false), 2000) } catch { /* ignore */ }
  }

  return (
    <div className="mt-4 space-y-4 rounded-2xl border border-zinc-700 bg-zinc-900/60 p-5">
      <label className="block text-sm"><span className="font-semibold text-white">Screen</span>
        <select value={slug} onChange={(e) => setSlug(e.target.value)} className="mt-1.5 h-10 w-full rounded-lg border border-zinc-600 bg-zinc-800 px-3 text-base text-white">
          {SCREENS.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
        </select>
      </label>
      <label className="block text-sm"><span className="font-semibold text-white">Your message <span className="font-normal text-zinc-400">(optional, 60 characters)</span></span>
        <input value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={60} placeholder="e.g. Contoso Finance Dept" className="mt-1.5 h-10 w-full rounded-lg border border-zinc-600 bg-zinc-800 px-3 text-base text-white placeholder:text-zinc-500" />
        <span className="mt-1 block text-xs text-zinc-400">Links, email addresses and phone numbers are removed automatically.</span>
      </label>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-zinc-200">
        <input type="checkbox" checked={drill} onChange={(e) => setDrill(e.target.checked)} className="mt-1 h-4 w-4 accent-cyan-400" />
        <span>End with a drill message<span className="block text-xs text-zinc-400">When they press Esc, the site says this was a security awareness drill and nothing was encrypted.</span></span>
      </label>
      <div className="rounded-lg border border-zinc-700 bg-black/40 p-3 text-xs break-all text-zinc-300">{url()}</div>
      <div className="flex flex-wrap gap-3">
        <button onClick={copy} className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-bold text-zinc-950 hover:bg-cyan-300">{copied ? <><Check className="h-4 w-4" /> Copied</> : <><Copy className="h-4 w-4" /> Copy link</>}</button>
        <a href={url()} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-zinc-500 bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:border-zinc-300">Preview</a>
      </div>
    </div>
  )
}
