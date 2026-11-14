import type { Metadata } from "next";
import { BeatHero } from "@/components/beat-bash/BeatHero";
import { Showcase } from "@/components/beat-bash/Showcase";
import { HowItPlays } from "@/components/beat-bash/HowItPlays";
import { Levels } from "@/components/beat-bash/Levels";
import { Mastery } from "@/components/beat-bash/Mastery";
import { Promises } from "@/components/beat-bash/Promises";
import { GetIt } from "@/components/beat-bash/GetIt";
import { Faq } from "@/components/ui/GameFaq";
import { localeInfo, localePath } from "@/i18n/locales";
import { pageAlternates, pageOpenGraph } from "@/i18n/metadata";
import { getText } from "@/i18n/server";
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
    gamePlatform: ["Android", "iOS"],
    operatingSystem: "Android 8.0+, iOS 15+",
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

export default function BeatBashPage() {
  return (
    <main>
      <StructuredData />
      <BeatHero />
      <Showcase />
      <HowItPlays />
      <Levels />
      <Mastery />
      <Promises />
      <Faq game="beatBash" />
      <GetIt />
    </main>
  );
}
