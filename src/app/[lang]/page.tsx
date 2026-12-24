import { Hero } from "@/components/home/Hero";
import { LineMap } from "@/components/home/LineMap";
import { BeatBashPanel, GemfirePanel } from "@/components/home/Panels";
import { Contact, Next, Studio } from "@/components/home/Studio";
import { localeInfo, localePath } from "@/i18n/locales";
import { getText } from "@/i18n/server";
import { games, site } from "@/lib/site";

/**
 * Structured data for the company. A store reviewer or a journalist looking
 * for the organisation behind the app finds it named here, with its product.
 */
async function StructuredData() {
  const { locale, t } = await getText();
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.company,
    url: `${site.url}${localePath(locale, "/")}`,
    logo: `${site.url}/apple-icon.png`,
    email: site.email,
    description: t.site.description,
    address: { "@type": "PostalAddress", addressLocality: site.address },
    makesOffer: games.map((game) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "VideoGame",
        name: game.name,
        url: `${site.url}${localePath(locale, game.path)}`,
        inLanguage: localeInfo[locale].tag,
        applicationCategory: "GameApplication",
        operatingSystem: "Android, iOS",
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Home() {
  return (
    <main className="relative">
      <StructuredData />
      <LineMap />
      <Hero />
      <div className="relative flex flex-col gap-16 sm:gap-24">
        <GemfirePanel />
        <BeatBashPanel />
      </div>
      <Next />
      <Studio />
      <Contact />
    </main>
  );
}
