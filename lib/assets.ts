/**
 * Static media (audio clips, thumbnails, icons, art) can be served from a separate host
 * (e.g. a Cloudflare R2 bucket on assets.pranksims.com) so they do not count as Vercel CDN requests.
 * Set NEXT_PUBLIC_ASSET_BASE=https://assets.pranksims.com in the Vercel project to switch it on.
 * With it unset, everything loads from the site itself exactly as before.
 */
const BASE = (process.env.NEXT_PUBLIC_ASSET_BASE ?? "").replace(/\/+$/, "")

export function asset(path: string): string {
  return BASE ? `${BASE}${path}` : path
}
