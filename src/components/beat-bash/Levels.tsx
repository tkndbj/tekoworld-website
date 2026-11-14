import Image from "next/image";
import { Rich } from "@/i18n/rich";
import { getText } from "@/i18n/server";
import { levels } from "@/lib/beat-bash";

/**
 * The levels, each a card cropped from a real run to the middle of the climb (the score and
 * the combo bar are the same on every level). Names are the game's own, in every language.
 */
export async function Levels() {
  const { locale, t } = await getText();
  const l = t.beatBash.levels;

  return (
    <section id="levels" className="relative scroll-mt-20 py-24 sm:py-32">
      <div
        aria-hidden
        className="orb"
        style={{ "--x": "30%", "--y": "40%", "--c": "var(--bb-violet)", "--s": "60rem" } as React.CSSProperties}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="reveal max-w-2xl">
          <p className="kicker">{l.kicker}</p>
          <h2 className="font-beat mt-4 text-4xl sm:text-5xl">
            <Rich value={l.title} locale={locale} hl="text-beat" />
          </h2>
          <p className="mt-5 text-lg text-ink-2">{l.body}</p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map((item, i) => (
            <li
              key={item.id}
              className="reveal panel card overflow-hidden"
              style={{ "--delay": `${(i % 3) * 60}ms`, "--glow": item.color } as React.CSSProperties}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={l.items[item.id].alt}
                  fill
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 90vw"
                  className="object-cover object-[50%_45%] transition-transform duration-700 hover:scale-[1.05]"
                />
              </div>
              <div className="p-6">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.14em]"
                  style={{ color: item.color }}
                >
                  {l.worlds[item.world]}
                </p>
                <h3 className="font-beat mt-2 text-2xl">{item.name}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{l.items[item.id].body}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="reveal mt-10 max-w-2xl text-ink-2">{l.more}</p>
      </div>
    </section>
  );
}
