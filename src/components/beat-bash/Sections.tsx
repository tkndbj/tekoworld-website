import Image from "next/image";
import logo from "../../../public/beat-bash/logo.webp";
import { SongWall } from "@/components/beat-bash/SongWall";
import { GameHero, GetIt, Opening } from "@/components/games/Shared";
import { Steps } from "@/components/games/Steps";
import { Clip } from "@/components/ui/Clip";
import { getText } from "@/i18n/server";
import { grades, levels, skins, stats, steps, worlds } from "@/lib/beat-bash";
import { beatBash } from "@/lib/site";

export async function Hero() {
  const { t } = await getText();
  return (
    <GameHero game="beatBash" site={beatBash} logo={logo} logoClass="w-[min(18.5rem,64vw)]" stats={stats}>
      <div className="relative h-[28rem] sm:h-[38rem] lg:h-auto">
        <div className="device absolute left-0 top-10 aspect-[9/17] w-[52%] max-w-[18rem] sm:left-[8%] lg:-left-4 lg:top-40">
          <Clip name="beatbash-city" label="Skyway" words={t.clip} eager />
        </div>
        <div className="device absolute right-0 top-0 aspect-[9/17] w-[52%] max-w-[18rem] sm:right-[8%] lg:right-0 lg:top-16">
          <Clip name="beatbash-tower" label="Helix Tower" words={t.clip} eager />
        </div>
      </div>
    </GameHero>
  );
}

export async function Play() {
  const { t } = await getText();
  const p = t.beatBash.play;
  return (
    <section className="wrap band">
      <Opening title={p.title} body={p.body} className="mb-16 lg:mb-6" />
      <Steps
        words={t.clip}
        steps={steps.map((s) => ({ ...s, title: p.steps[s.id].title, body: p.steps[s.id].body }))}
      />
    </section>
  );
}

/** The two worlds, then every level in them on one wall you can listen to. */
export async function Levels() {
  const { t } = await getText();
  const l = t.beatBash.levels;

  return (
    <section id="levels" className="panel bg-night">
      <div className="wrap band">
        <Opening title={l.title} body={l.body} />

        <SongWall
          worlds={worlds.map((w) => ({
            ...w,
            body: l.worlds[w.id],
            levels: levels.filter((x) => x.world === w.id),
          }))}
          words={{ listen: l.listen, stop: l.stop }}
        />
      </div>
    </section>
  );
}

/** What there is to chase once the beat is in your thumb, each beside the thing itself. */
export async function Mastery() {
  const { t } = await getText();
  const m = t.beatBash.mastery;
  const [run, boards, badges, cubes] = m.items;

  return (
    <section className="band overflow-hidden">
      <div className="wrap">
        <Opening title={m.title} body={m.body} />
        <div className="mt-16 grid gap-x-14 gap-y-14 border-t border-line pt-14 lg:grid-cols-3">
          <div>
            <h3 className="heading">{run.title}</h3>
            <p className="mt-3 text-ink-2">{run.body}</p>
          </div>
          <div>
            <h3 className="heading">{boards.title}</h3>
            <p className="mt-3 text-ink-2">{boards.body}</p>
          </div>
          <div>
            <h3 className="heading">{badges.title}</h3>
            <p className="mt-3 text-ink-2">{badges.body}</p>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-4 items-center gap-x-2 gap-y-4 sm:grid-cols-7 sm:gap-x-5" aria-hidden>
          {grades.map((g) => (
            <li key={g} className="hop">
              <Image src={`/beat-bash/grades/${g}.webp`} alt="" width={240} height={200} unoptimized loading="lazy" className="w-full" />
            </li>
          ))}
        </ul>

        <div className="mt-24 max-w-2xl">
          <h3 className="title text-[clamp(1.8rem,3.2vw,3rem)]!">
            {cubes.title}
          </h3>
          <p className="lede mt-4 text-ink-2">{cubes.body}</p>
        </div>
      </div>
      <ul className="shelf-track mt-10 grid w-max grid-flow-col grid-rows-2 gap-x-3 gap-y-3 px-5 sm:gap-x-6 sm:px-10" aria-hidden>
        {skins.map((s) => (
          <li key={s} className="hop">
            <Image src={`/beat-bash/skins/${s}.webp`} alt="" width={220} height={220} unoptimized loading="lazy" className="w-28 sm:w-44" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Get() {
  return (
    <GetIt game="beatBash" site={beatBash}>
      <Image
        src={logo}
        alt=""
        sizes="26rem"
        className="mx-auto w-[min(26rem,70%)] self-center pb-14 lg:pb-0"
      />
    </GetIt>
  );
}
