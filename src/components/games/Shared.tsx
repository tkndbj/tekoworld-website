import Image, { type StaticImageData } from "next/image";
import { ViewTransition } from "react";
import { Question } from "@/components/Question";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { Rich } from "@/i18n/rich";
import type { RichText } from "@/i18n/rich-text";
import { getText } from "@/i18n/server";
import type { Game } from "@/lib/site";

/** Which dictionary block a game's page reads, and the colour of its line. */
export type GameKey = "gemfire" | "beatBash";

const look = {
  gemfire: { panel: "panel-gem", morph: "panel-gemfire" },
  beatBash: { panel: "panel-bash", morph: "panel-beat-bash" },
} as const;

/**
 * The top of a game's page: its panel from the front page, opened up (the shared
 * ViewTransition name is what lets the browser grow one into the other), and its figures.
 */
export async function GameHero({
  game,
  site,
  logo,
  logoClass,
  stats,
  children,
}: {
  game: GameKey;
  site: Game;
  logo: StaticImageData;
  logoClass: string;
  stats: readonly string[];
  /** The right-hand side: the game itself. */
  children: React.ReactNode;
}) {
  const { t } = await getText();
  const g = t[game];

  return (
    <>
      <ViewTransition name={look[game].morph} share="panel-morph" default="none">
        <section className={`panel ${look[game].panel}`}>
          <div className="wrap grid gap-x-12 lg:min-h-[min(calc(100svh-6rem),52rem)] lg:grid-cols-[1.25fr_1fr]">
            <div className="flex flex-col items-start justify-center py-14 sm:py-16">
              <h1>
                <Image src={logo} alt={site.name} preload sizes="28rem" className={logoClass} />
              </h1>
              <p className="title mt-7 max-w-2xl text-[clamp(1.95rem,3.3vw,3.1rem)]!">{g.pitch}</p>
              <p className="lede mt-5 max-w-xl">{g.hero.body}</p>
              <StoreButtons game={site} className="mt-8" />
              <ul className="mt-8 flex max-w-xl flex-wrap gap-x-7 gap-y-2 font-semibold">
                {g.hero.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            </div>
            {children}
          </div>
        </section>
      </ViewTransition>

      <dl className="wrap grid grid-cols-2 gap-x-8 gap-y-10 py-16 sm:py-20 lg:grid-cols-4">
        {stats.map((value, i) => (
          <div key={i} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 text-ink-2">{g.hero.stats[i]}</dt>
            <dd className="title">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** A section's opening: its title, and what it is about beside or under it. */
export async function Opening({
  title,
  body,
  className = "",
}: {
  title: RichText;
  body?: string;
  className?: string;
}) {
  const { locale } = await getText();
  return (
    <div className={`reveal max-w-4xl ${className}`}>
      <h2 className="title">
        <Rich value={title} locale={locale} />
      </h2>
      {body ? <p className="lede mt-6 max-w-2xl opacity-80">{body}</p> : null}
    </div>
  );
}

/** What the studio promises about the game: each true of the build, and repeated in the policies. */
export async function Promises({
  title,
  items,
}: {
  title: RichText;
  items: { title: string; body: string }[];
}) {
  return (
    <section className="wrap band pb-12! sm:pb-16!">
      <Opening title={title} />
      <ul className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.title} className="reveal border-t border-line py-8">
            <h3 className="heading">{p.title}</h3>
            <p className="mt-3 text-ink-2">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A game's short answers. */
export async function Faq({ game }: { game: GameKey }) {
  const { locale, t } = await getText();
  const f = t[game].faq;

  return (
    <section id="faq" className="wrap band pt-0!">
      <div className="grid gap-x-16 gap-y-10 border-t border-line pt-16 lg:grid-cols-[1fr_1.4fr] lg:pt-24">
        <div>
          <h2 className="title">
            <Rich value={f.title} locale={locale} />
          </h2>
          <p className="mt-6 max-w-sm text-ink-2">
            <Rich value={f.body} locale={locale} link="font-semibold text-ink underline underline-offset-4" />
          </p>
        </div>
        <div>
          {f.items.map((item) => (
            <Question key={item.q} q={item.q}>
              <p>{item.a}</p>
            </Question>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The last word on a game's page: where to get it. */
export async function GetIt({
  game,
  site,
  children,
}: {
  game: GameKey;
  site: Game;
  children: React.ReactNode;
}) {
  const { t } = await getText();
  const g = t[game];

  return (
    <section id="get" className={`panel ${look[game].panel} mb-5`}>
      <div className="wrap grid items-end gap-x-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="py-16 sm:py-24">
          <h2 className="title">{g.getIt.kicker}</h2>
          <p className="lede mt-5 max-w-md">
            {g.pitch} {g.getIt.free}
          </p>
          <StoreButtons game={site} className="mt-9" />
        </div>
        {children}
      </div>
    </section>
  );
}
