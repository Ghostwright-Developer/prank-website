import "@/components/cyber.css"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SupportCard } from "@/components/support-button"
import { pageMetadata } from "@/lib/seo"
import { TrainerForm } from "./trainer-form"

export const metadata = pageMetadata({
  title: "Fake Ransomware Screens for Security Awareness Training",
  description: "Free, ad-free fake ransomware screens for security awareness drills. Add your own message, end with a drill notice, and send a link. Nothing is encrypted or installed.",
  path: "/for-trainers",
  keywords: ["fake ransomware for security awareness training", "ransomware simulation screen", "fake ransom note for training", "ransomware drill", "security awareness prank"],
})

export default function ForTrainersPage() {
  return (
    <main className="cy min-h-screen bg-[#0a0a0f] text-zinc-200">
      <div className="mx-auto max-w-3xl px-5 py-10">
        <Link prefetch={false} href="/" className="mb-8 inline-flex items-center gap-2 text-zinc-300 hover:text-cyan-300"><ArrowLeft className="h-4 w-4" /> Back to Home</Link>
        <h1 className="font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white">Fake ransomware screens for security awareness training</h1>
        <p className="mt-4 leading-relaxed">Some training tools block real malware techniques, so teams use a harmless web page instead. These screens run in the browser only. They do not encrypt, download, read or send anything, there are no ads, and there is nothing to allowlist except pranksims.com.</p>

        <h2 className="mt-8 text-xl font-semibold text-white">Build a link</h2>
        <TrainerForm />

        <h2 className="mt-10 text-xl font-semibold text-white">Before you use it on staff</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
          <li>Clear it with HR or management. A surprise fake attack can upset people, and some workplaces have rules about deceptive tests.</li>
          <li>Do not run it on someone who has recently had a real incident.</li>
          <li>Follow up straight away: say it was a drill, what the screen got wrong or right, and what to do in a real attack (disconnect, do not pay, call IT).</li>
          <li>The screens reveal themselves when someone presses Esc or Q, so no one is stuck on them.</li>
        </ul>

        <h2 className="mt-10 text-xl font-semibold text-white">Questions</h2>
        <div className="mt-3 space-y-5">
          <div><h3 className="font-semibold text-zinc-100">Is anything collected from the person who opens it?</h3><p className="mt-1 leading-relaxed">Nothing they type is stored or sent. The site counts page views and which screens are opened, as described on the <Link prefetch={false} href="/privacy" className="text-cyan-300 underline underline-offset-2">privacy page</Link>.</p></div>
          <div><h3 className="font-semibold text-zinc-100">Can I put my company logo or a phone number on it?</h3><p className="mt-1 leading-relaxed">No. The message is plain text, and links, email addresses and phone numbers are stripped. This keeps the screens from being used for real scams.</p></div>
          <div><h3 className="font-semibold text-zinc-100">Is it free?</h3><p className="mt-1 leading-relaxed">Yes. If it saves you time, tips pay for hosting.</p></div>
        </div>

        <SupportCard variant="slim" placement="for_trainers" className="mt-12" />
      </div>
    </main>
  )
}
