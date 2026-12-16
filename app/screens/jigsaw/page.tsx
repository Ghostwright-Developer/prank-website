"use client"

import { useEffect, useState } from "react"
import { FullscreenPrank } from "@/components/fullscreen-prank"
import { DRILL_EXIT, formatDuration, useBlink, useCountdown, useCustomText } from "@/components/prank-kit"

// Jigsaw-style note: a countdown, and a file is "deleted" every time it hits zero.
const START = 60 * 60
const FILES = [
  "Documents\\homework_final_v2.docx", "Pictures\\summer_trip_001.jpg", "Pictures\\summer_trip_002.jpg",
  "Desktop\\passwords_DO_NOT_OPEN.txt", "Music\\playlist_best_of.m3u", "Downloads\\game_installer.exe",
  "Videos\\birthday_party.mp4", "Documents\\taxes_2025.pdf", "Desktop\\resume.docx", "Pictures\\profile_pic.png",
]

export default function JigsawScreen() {
  const left = useCountdown(START)
  const custom = useCustomText()
  const caret = useBlink(500)
  const [deleted, setDeleted] = useState(0)
  const [flash, setFlash] = useState(false)

  // Every 12 seconds another file is "deleted" so the viewer sees it happen.
  useEffect(() => {
    const id = setInterval(() => {
      setDeleted((d) => Math.min(FILES.length, d + 1))
      setFlash(true)
      setTimeout(() => setFlash(false), 300)
    }, 12000)
    return () => clearInterval(id)
  }, [])

  return (
    <FullscreenPrank sound="pulse" exitMessage={custom.drill ? DRILL_EXIT : "NOTHING WAS DELETED - IT WAS A PRANK!"} className={`cursor-none font-mono ${flash ? "bg-[#2a0000]" : "bg-black"}`}>
      <div className="flex h-full w-full flex-col items-center justify-center gap-6 p-8 text-center text-[#ff3030]">
        <p className="text-3xl font-bold md:text-5xl">YOUR FILES ARE BEING DELETED</p>
        {custom.text && <p className="text-xl font-bold text-[#ff9090] md:text-2xl">{custom.text}</p>}
        <p className="max-w-2xl text-lg text-[#ff9090]">Every hour a file is permanently removed. After 24 hours all of them are gone for good. The only way to stop it is to pay.</p>
        <p className="text-6xl font-bold tabular-nums md:text-8xl">{formatDuration(left)}</p>
        <p className="text-lg">Next file deleted when the clock reaches zero.</p>
        <div className="w-full max-w-xl border border-[#ff3030]/60 bg-black/70 p-4 text-left text-sm text-[#ff7070]">
          <p className="mb-2 font-bold text-[#ff3030]">Files deleted so far: {deleted}</p>
          {FILES.slice(0, deleted).map((f) => <p key={f} className="line-through opacity-80">C:\Users\User\{f}</p>)}
          {deleted === 0 && <p className="opacity-70">None yet.</p>}
        </div>
        <p className="text-lg">Send 0.15 BTC to the address below, then enter your key{caret ? "_" : " "}</p>
        <p className="break-all text-sm text-[#ff9090]">bc1q8w3n5k2v7x9m4t6y0p1r3e5d7f9h2j4l6</p>
        <p className="text-xs text-[#ff6060]/70">Closing this window will delete 1,000 files immediately.</p>
      </div>
    </FullscreenPrank>
  )
}
