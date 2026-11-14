import { Rich } from "@/i18n/rich";
import { getText } from "@/i18n/server";

const colors = ["var(--bb-cyan)", "var(--bb-pink)", "var(--bb-yellow)", "var(--bb-violet)"] as const;

/**
 * What there is to chase once the beat is in your thumb: grades and flow, the boards,
 * achievements and cube skins. Four cards, each one of the game's systems in a sentence.
 */
export async function Mastery() {
  const { locale, t } = await getText();
  const m = t.beatBash.mastery;

  return (
    <section id="mastery" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="reveal max-w-2xl">
          <p className="kicker">{m.kicker}</p>
          <h2 className="font-beat mt-4 text-4xl sm:text-5xl">
            <Rich value={m.title} locale={locale} hl="text-beat" />
          </h2>
          <p className="mt-5 text-lg text-ink-2">{m.body}</p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {m.items.map((item, i) => (
            <li
              key={item.title}
              className="reveal panel card p-7"
              style={{ "--delay": `${i * 60}ms`, "--glow": colors[i % colors.length] } as React.CSSProperties}
            >
              <p className="font-beat text-4xl" style={{ color: colors[i % colors.length] }}>
                {item.badge}
              </p>
              <h3 className="font-beat mt-3 text-2xl">{item.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
