import "@/components/cyber.css"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SupportCard } from "@/components/support-button"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Prank a Friend With a Link: Fake Screens You Can Send",
  description: "Send a fake Windows update, virus, ransomware or hacker screen to a friend as a link. No download, no sign-up, nothing to install, and it works from your phone.",
  path: "/send-a-prank",
  keywords: ["prank a friend remotely", "prank website to send a friend", "send a prank link", "fake screen prank link", "prank screens to send a friend"],
})

const PICKS = [
  { href: "/screens/minecraft-update", name: "Minecraft update", why: "Great for gamers and kids who play on a PC." },
  { href: "/screens/webcam", name: "Webcam activated", why: "The most used screen. Short, scary and easy to explain." },
  { href: "/screens/wannacry", name: "WannaCry ransomware", why: "For anyone in IT or who reads tech news." },
  { href: "/screens/fake-antivirus", name: "Fake antivirus scan", why: "Looks like a real scan finding dozens of threats." },
  { href: "/screens/windows-xp-tour", name: "Windows XP tour", why: "A gentle, nostalgic one for older relatives and coworkers." },
]

const STEPS = [
  "Pick a screen from the list or browse a category. Each one opens in your browser.",
  "Use the share button on the prank page to copy its link, or send it by message or email.",
  "Your friend opens the link on their computer. The screen goes fullscreen and looks like the real thing.",
  "Tell them it is a prank soon after. They can press Esc or close the tab at any time.",
]

const FAQ = [
  { q: "Do I need to touch my friend's computer?", a: "No. You send a link and they open it. That is the difference from tools that need you at the keyboard." },
  { q: "Is anything installed or downloaded?", a: "No. Every screen is a web page. Nothing is installed, downloaded or encrypted, and nothing a person types is sent anywhere." },
  { q: "Will it work on a phone?", a: "Yes, in any modern browser. Desktop gives the best fullscreen effect, and there are phone screens too, such as iOS and Android lock screens." },
  { q: "How do they get out of it?", a: "Press Esc or close the tab. Nothing on the computer has changed." },
  { q: "Who should I not prank?", a: "Anyone who has just had a real security problem, anyone who might panic seriously, and shared or work computers where it could cause trouble. Keep it short and reveal it yourself." },
]

export default function SendAPrankPage() {
  return (
    <main className="cy min-h-screen bg-[#0a0a0f] text-zinc-200">
      <div className="mx-auto max-w-3xl px-5 py-10">
        <Link prefetch={false} href="/" className="mb-8 inline-flex items-center gap-2 text-zinc-300 hover:text-cyan-300"><ArrowLeft className="h-4 w-4" /> Back to Home</Link>
        <h1 className="font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white">Prank a friend with a link</h1>
        <p className="mt-4 leading-relaxed">PrankSims has dozens of realistic fake screens: Windows updates, blue screens, virus scans, ransomware notes and hacker alerts. You do not need to be near your friend&apos;s computer. Copy the link, send it, and let them find it.</p>

        <h2 className="mt-10 text-xl font-semibold text-white">How it works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed">
          {STEPS.map((s) => <li key={s}>{s}</li>)}
        </ol>

        <h2 className="mt-10 text-xl font-semibold text-white">Good ones to start with</h2>
        <ul className="mt-3 space-y-3">
          {PICKS.map((p) => (
            <li key={p.href}><Link prefetch={false} href={p.href} className="font-semibold text-cyan-300 hover:underline">{p.name}</Link><span className="text-zinc-300"> &ndash; {p.why}</span></li>
          ))}
        </ul>
        <p className="mt-4 text-zinc-300">More: <Link prefetch={false} href="/screens" className="text-cyan-300 underline underline-offset-2">all prank screens</Link>, <Link prefetch={false} href="/category/ransomware" className="text-cyan-300 underline underline-offset-2">fake ransomware</Link>, <Link prefetch={false} href="/category/windows" className="text-cyan-300 underline underline-offset-2">Windows</Link>.</p>

        <h2 className="mt-10 text-xl font-semibold text-white">Questions</h2>
        <div className="mt-3 space-y-5">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-zinc-100">{f.q}</h3>
              <p className="mt-1 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <SupportCard variant="slim" placement="send_a_prank" className="mt-12" />
      </div>
    </main>
  )
}
