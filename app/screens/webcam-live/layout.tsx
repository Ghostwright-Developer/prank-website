import type { Metadata } from "next"
import { screenMetadata } from "@/lib/seo"

export const metadata: Metadata = screenMetadata("webcam-live")

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
