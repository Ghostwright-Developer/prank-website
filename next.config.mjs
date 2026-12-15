/** @type {import('next').NextConfig} */
const REMOVED = [
  "keyboard-subscription", "update-delivery", "rogue-cursor", "autocomplete-gone-feral",
  "meeting-you-forgot", "free-trial-expired", "windows-wants-to-talk", "computer-resignation",
]

const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Long browser/CDN cache for static media so repeat plays don't re-hit the CDN.
  async headers() {
    const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }]
    return [
      { source: "/voice/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/sfx/:path*", headers: longCache },
      { source: "/thumbs/:path*", headers: longCache },
      { source: "/art/:path*", headers: longCache },
      { source: "/icons/:path*", headers: longCache },
    ]
  },
  // Retired comedy screens: send old links (and search results) to the comedy category.
  async redirects() {
    return REMOVED.flatMap((slug) => [
      { source: `/screens/${slug}`, destination: "/category/comedy", permanent: true },
      { source: `/guide/${slug}`, destination: "/category/comedy", permanent: true },
    ])
  },
}

export default nextConfig
