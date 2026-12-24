import type { Metadata } from "next";
import { Faq, Promises } from "@/components/games/Shared";
import { Hero, Play, Levels, Mastery, Get } from "@/components/beat-bash/Sections";
import { localeInfo, localePath } from "@/i18n/locales";
import { pageAlternates, pageOpenGraph } from "@/i18n/metadata";
import { getText } from "@/i18n/server";
import { promises } from "@/lib/beat-bash";
import { beatBash, site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getText();
  const title = `${beatBash.name} - ${t.beatBash.genre}`;

  return {
    title: beatBash.name,
    description: t.beatBash.description,
    alternates: pageAlternates(locale, beatBash.path),
    openGraph: {
      ...pageOpenGraph(locale, beatBash.path),
      title,
      description: t.beatBash.description,
      images: [{ url: "/og-beat-bash.jpg", width: 1200, height: 630, alt: t.beatBash.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.beatBash.description,
      images: ["/og-beat-bash.jpg"],
    },
  };
}

/** Structured data for the listing: price, publisher and the FAQ, as on the Gemfire page. */
async function StructuredData() {
  const { locale, t } = await getText();
  const data = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: beatBash.name,
    url: `${site.url}${localePath(locale, beatBash.path)}`,
    inLanguage: localeInfo[locale].tag,
    description: t.beatBash.description,
    applicationCategory: "GameApplication",
    genre: ["Rhythm", "Music", "Arcade"],
    gamePlatform: ["Android"],
    operatingSystem: "Android 8.0+",
    publisher: { "@type": "Organization", name: site.company, url: site.url },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    mainEntity: {
      "@type": "FAQPage",
      mainEntity: t.beatBash.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default async function BeatBashPage() {
  const { t } = await getText();
  const p = t.beatBash.promises;

  return (
    <main>
      <StructuredData />
      <Hero />
      <Play />
      <Levels />
      <Mastery />
      <Promises title={p.title} items={promises.map((id) => p.list[id])} />
      <Faq game="beatBash" />
      <Get />
    </main>
  );
}
