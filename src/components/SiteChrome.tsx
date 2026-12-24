import Link from "next/link";
import { beatBash, formatDate, gemfire, site } from "@/lib/site";
import { Letters, Wordmark } from "@/components/ui/Wordmark";
import { MobileNav } from "@/components/ui/MobileNav";
import { NavLink } from "@/components/ui/NavLink";
import { LanguageMenu } from "@/components/ui/LanguageMenu";
import { dictionaries, type Dictionary } from "@/i18n/dictionaries";
import { defaultLocale, localeInfo, localePath, type Locale } from "@/i18n/locales";
import { getText } from "@/i18n/server";

function nav(t: Dictionary, locale: Locale) {
  return [
    { href: localePath(locale, gemfire.path), label: gemfire.name },
    { href: localePath(locale, beatBash.path), label: beatBash.name },
    { href: localePath(locale, "/#studio"), label: t.nav.studio },
    { href: localePath(locale, "/support"), label: t.nav.support },
  ];
}

function legal(t: Dictionary, locale: Locale) {
  return [
    { href: localePath(locale, "/privacy"), label: t.nav.privacy },
    { href: localePath(locale, "/terms"), label: t.nav.terms },
    { href: localePath(locale, "/delete-account"), label: t.nav.deleteData },
  ];
}

/**
 * Header and footer take the locale as a prop rather than reading the route, because the
 * global 404 (an address that matched no route, so has no `[lang]`) draws them too.
 */
export function SiteHeader({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <header className="site-header sticky top-0 z-50 bg-paper">
      <nav aria-label={t.nav.main} className="wrap flex min-h-18 items-center gap-8">
        <Link href={localePath(locale, "/")} className="shrink-0" aria-label={t.nav.home}>
          <Wordmark />
        </Link>

        <ul className="ml-auto hidden items-center gap-8 lg:flex">
          {nav(t, locale).map((item) => (
            <li key={item.href}>
              <NavLink href={item.href}>{item.label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <LanguageMenu current={locale} label={t.nav.language} />
        </div>

        <MobileNav
          items={[...nav(t, locale), ...legal(t, locale).map((item) => ({ ...item, minor: true }))]}
          current={locale}
          words={{
            menu: t.nav.menu,
            open: t.nav.openMenu,
            close: t.nav.closeMenu,
            language: t.nav.language,
          }}
        />
      </nav>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  /*
   * Credits and app-ads.txt are only here, not in the mobile menu with the other small print:
   * neither is something a player is looking for.
   */
  const small = [
    ...legal(t, locale),
    { href: localePath(locale, "/credits"), label: t.nav.credits },
  ];

  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="wrap pb-10 pt-20 sm:pt-24">
        <Letters className="h-auto w-full max-w-[34rem]" />

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_0.8fr_0.9fr_1.2fr]">
          <div>
            <p className="max-w-sm text-white/75">{t.footer.blurb}</p>
            <a href={`mailto:${site.email}`} className="link mt-6 inline-block font-semibold">
              {site.email}
            </a>
          </div>

          <Column title={t.footer.studio} items={nav(t, locale)} />

          <Column title={t.footer.smallPrint} items={small}>
            <li>
              <a href="/app-ads.txt" className="inline-block py-1.5 opacity-70 transition-opacity hover:opacity-100">
                app-ads.txt
              </a>
            </li>
          </Column>

          <div>
            <h2 className="mb-2 font-bold">{t.nav.language}</h2>
            <LanguageMenu current={locale} label={t.nav.language} variant="list" />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/20 pt-6 text-sm text-white/65 sm:flex-row sm:justify-between sm:gap-10">
          <p>{t.footer.copyright(new Date().getFullYear())}</p>
          <p className="shrink-0">{site.address}</p>
        </div>
      </div>
    </footer>
  );
}

function Column({
  title,
  items,
  children,
}: {
  title: string;
  items: { href: string; label: string }[];
  children?: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-2 font-bold">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-block py-1.5 opacity-70 transition-opacity hover:opacity-100"
            >
              {item.label}
            </Link>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}

/**
 * The shell every policy page uses: a title, the date it was last changed, and
 * a measure that keeps long text readable. The date is not decoration - a
 * policy without a visible revision date is one a reader cannot tell has
 * changed.
 */
export async function LegalPage({
  title,
  intro,
  path,
  children,
}: {
  title: string;
  intro?: string;
  /** The page's locale-free address, for the link to the English original. */
  path: string;
  children: React.ReactNode;
}) {
  const { locale, t } = await getText();

  return (
    <main className="wrap pb-28 pt-12 sm:pt-20">
      <header className="max-w-5xl">
        <h1 className="display">{title}</h1>
        {intro ? <p className="lede mt-8 max-w-2xl text-ink-2">{intro}</p> : null}
        <p className="mt-6 text-ink-3">
          {t.legal.lastUpdated} {formatDate(site.updated, localeInfo[locale].tag)}
        </p>
        {/*
          A translated policy says that it is one, and points at the original. The policies
          are legal documents written in English; a translation is there to be understood,
          and where the two differ the English text is the one that was agreed.
        */}
        {locale !== defaultLocale ? (
          <p className="mt-2 max-w-2xl text-ink-3">
            {t.legal.translated}{" "}
            <a
              href={localePath(defaultLocale, path)}
              hrefLang={localeInfo[defaultLocale].tag}
              className="font-semibold text-gem underline underline-offset-4"
            >
              {t.legal.original}
            </a>
          </p>
        ) : null}
      </header>
      <div className="prose-legal mt-14 max-w-3xl border-t border-line pt-12">{children}</div>
    </main>
  );
}

/** A short, plain-words box at the top of a long document. */
export async function Summary({ children }: { children: React.ReactNode }) {
  const { t } = await getText();

  return (
    <aside className="not-prose rounded-3xl bg-wash p-7 sm:p-9">
      <p className="heading mb-3">{t.legal.inShort}</p>
      <div className="text-ink-2">{children}</div>
    </aside>
  );
}
