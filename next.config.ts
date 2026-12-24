import type { NextConfig } from "next";
import { defaultLocale, locales } from "./src/i18n/locales";

/*
 * Every page lives under `src/app/[lang]`, and English is served without the prefix.
 *
 * The English addresses (/privacy, /terms, /support, /delete-account, /gemfire, /beat-bash) are written
 * into both store listings, the AdMob consent message and the game binary, so they must keep
 * answering 200 at exactly those paths: no redirect, which a crawler or a store review may
 * not follow. A rewrite maps them onto `/en/...` inside the server; the reader never sees it.
 *
 * Rewrites returned as an array run after public files and static routes (app-ads.txt,
 * sitemap.xml, the icons) and before dynamic ones, which is the order wanted here. The
 * internal `/en/...` spelling redirects back to the public one, so English has exactly one
 * address per page.
 */
const others = locales.filter((l) => l !== defaultLocale).join("|");

const nextConfig: NextConfig = {
  experimental: {
    // An unmatched address has no `[lang]` and so no root layout; app/global-not-found.tsx
    // draws the whole 404 document instead of Next's unstyled default.
    globalNotFound: true,
  },
  async rewrites() {
    return [
      { source: "/", destination: `/${defaultLocale}` },
      // Vercel asks for the home page's prefetch and navigation data as files named "index".
      // Without these two the rule below sends them to /en/index..., which does not exist, and
      // every link home falls back to a full page load.
      { source: "/index.rsc", destination: `/${defaultLocale}.rsc` },
      { source: "/index.segments/:path*", destination: `/${defaultLocale}.segments/:path*` },
      {
        source: `/:path((?!(?:${others}|${defaultLocale})(?:/|$)).+)`,
        destination: `/${defaultLocale}/:path`,
      },
    ];
  },
  async redirects() {
    return [
      // Beat Bash was announced here as Balance Buddies: keep any old link landing on it.
      { source: "/balance-buddies", destination: "/beat-bash", permanent: true },
      { source: `/:lang(${others})/balance-buddies`, destination: "/:lang/beat-bash", permanent: true },
      { source: `/${defaultLocale}`, destination: "/", permanent: true },
      { source: `/${defaultLocale}/:path*`, destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
