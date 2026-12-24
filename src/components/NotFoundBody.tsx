import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { dictionaries } from "@/i18n/dictionaries";
import { localePath, type Locale } from "@/i18n/locales";

/**
 * The 404 page: a line that runs to the edge of the map and stops. Takes the locale as a prop
 * rather than reading the route, because the global 404 (an address that matched no route at
 * all) has no `[lang]` to read.
 */
export function NotFoundBody({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].notFound;

  return (
    <main className="relative flex flex-1 flex-col overflow-hidden pb-28 pt-12 sm:pt-20">
      <div className="wrap">
        <h1 className="display max-w-4xl">{t.title}</h1>
        <p className="lede mt-8 max-w-xl text-ink-2">{t.body}</p>
        <Link href={localePath(locale, "/")} className="btn btn-ink mt-10">
          {t.home}
          <Arrow />
        </Link>
      </div>
      <div aria-hidden className="mt-24 flex items-center">
        <span className="h-[1.4rem] w-[58%] bg-gem" />
        <span className="station -ml-1 scale-[1.9]" />
      </div>
    </main>
  );
}
