import Image from "next/image";
import Link from "next/link";
import { Rich } from "@/i18n/rich";
import { localePath } from "@/i18n/locales";
import { getText } from "@/i18n/server";
import { site } from "@/lib/site";

/** The end of the built line: a dashed one runs on to a stop that is still empty. */
export async function Next() {
  const { t } = await getText();

  return (
    <section className="wrap relative pt-32 sm:pt-44">
      <div className="flex gap-6 sm:gap-9">
        <span data-stop="next" className="station mt-1 shrink-0 scale-[1.35]" />
        <div className="max-w-2xl">
          <h2 className="heading sm:text-3xl">{t.home.games.nextTitle}</h2>
          <p className="lede mt-4 text-ink-2">{t.home.games.nextBody}</p>
        </div>
      </div>
    </section>
  );
}

const PILLARS = ["mechanics", "thumb", "phone", "self"] as const;

/** Who the studio is: what it believes, said plainly, four times. */
export async function Studio() {
  const { locale, t } = await getText();
  const s = t.home.studio;

  return (
    <section id="studio" className="wrap band">
      <div className="grid gap-x-16 gap-y-14 border-t border-line pt-16 lg:grid-cols-[1fr_1.05fr] lg:pt-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="title">
            <Rich value={s.title} locale={locale} />
          </h2>
          <p className="lede mt-7 max-w-lg text-ink-2">{s.body}</p>
        </div>
        <dl>
          {PILLARS.map((id) => (
            <div key={id} className="reveal border-b border-line py-9 first:pt-0 last:border-b-0">
              <dt className="heading">{s.pillars[id].title}</dt>
              <dd className="mt-3 max-w-xl text-ink-2">{s.pillars[id].body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const CROWD = [
  { src: "/gemfire/companions/sprocket.webp", size: "w-[30%] -mr-2" },
  { src: "/gemfire/companions/monarch.webp", size: "w-[42%] -mb-1" },
  { src: "/beat-bash/skins/gummy.webp", size: "w-[32%] -ml-3 mb-1" },
] as const;

/**
 * The one way to reach the studio. Press, partnership and player support all
 * land in the same inbox on purpose - there is one team, and it reads all of it.
 */
export async function Contact() {
  const { locale, t } = await getText();
  const c = t.home.contact;

  return (
    <section id="contact" className="panel mb-5 bg-sun text-ink">
      <div className="wrap grid items-end gap-x-12 lg:grid-cols-[1.25fr_1fr]">
        <div className="pb-6 pt-20 sm:pt-28 lg:pb-28">
        <h2 className="title max-w-4xl">
          <Rich value={c.title} locale={locale} />
        </h2>
        <p className="lede mt-7 max-w-xl">{c.body}</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-6">
          <a href={`mailto:${site.email}`} className="btn btn-ink max-w-full break-all">
            {site.email}
          </a>
          <Link href={localePath(locale, "/support")} className="link font-semibold">
            {c.support}
          </Link>
        </div>
        </div>
        {/* The two games' own crowd, come to see who is writing. */}
        <div aria-hidden className="flex items-end justify-center gap-1 pt-10">
          {CROWD.map((c) => (
            <Image key={c.src} src={c.src} alt="" width={240} height={240} unoptimized loading="lazy" className={`hop min-w-0 ${c.size}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
