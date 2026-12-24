import Image from "next/image";
import logo from "../../../public/gemfire/logo.webp";
import { GameHero, GetIt, Opening } from "@/components/games/Shared";
import { Steps } from "@/components/games/Steps";
import { TurretRack } from "@/components/gemfire/TurretRack";
import { Clip } from "@/components/ui/Clip";
import { getText } from "@/i18n/server";
import { bosses, chapters, charms, companions, kit, stats, steps, turretTiers } from "@/lib/content";
import { gemfire } from "@/lib/site";

export async function Hero() {
  const { t } = await getText();
  return (
    <GameHero game="gemfire" site={gemfire} logo={logo} logoClass="w-[min(28rem,86vw)]" stats={stats}>
      <div className="relative h-[30rem] sm:h-[38rem] lg:h-auto">
        <div className="device absolute left-1/2 top-0 aspect-[9/19.5] w-[17rem] -translate-x-1/2 sm:w-[21rem] lg:top-16">
          <Clip name="gemfire-power" label={t.gemfire.ogAlt} words={t.clip} eager />
        </div>
      </div>
    </GameHero>
  );
}

export async function Play() {
  const { t } = await getText();
  const p = t.gemfire.play;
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

/** Thirty turrets to look through, then the small things that turn a bad wave around. */
export async function Arsenal() {
  const { t, game } = await getText();
  const a = t.gemfire.arsenal;

  return (
    <section className="panel bg-wash text-ink">
      <div className="wrap band">
        <Opening title={a.title} body={a.body} className="mb-14" />
        <TurretRack
          tiers={turretTiers.map((ids, i) => ({
            name: game.tiers[i],
            turrets: ids.map((id) => ({ id, name: game.turrets[id].name, note: game.turrets[id].note })),
          }))}
        />

        <div className="mt-20 grid gap-x-14 gap-y-14 lg:grid-cols-[1fr_1.75fr]">
          <div>
            <h3 className="heading">{a.charms}</h3>
            <ul className="mt-6 space-y-6">
              {charms.map((id) => (
                <li key={id} className="flex items-start gap-4">
                  <Image src={`/gemfire/gems/${id}.webp`} alt="" width={144} height={144} unoptimized className="w-14 shrink-0" />
                  <p className="text-ink-2">{a.charmNotes[id]}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="heading">{a.kit}</h3>
            <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {kit.map((id) => (
                <li key={id} className="flex items-start gap-4">
                  <Image src={`/gemfire/kit/${id}.webp`} alt="" width={120} height={120} unoptimized className="w-14 shrink-0" />
                  <p className="text-ink-2">
                    <strong className="block font-bold text-ink">{game.kit[id].name}</strong>
                    {game.kit[id].note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The chapters as a strip of their own maps, the bosses in a line-up, and the two endless tracks. */
export async function Campaign() {
  const { t, game } = await getText();
  const c = t.gemfire.campaign;

  return (
    <section className="band overflow-hidden">
      <div className="wrap">
        <Opening title={c.title} body={c.body} />
      </div>

      <div className="shelf mt-14" tabIndex={0} role="group" aria-label={c.title.map((x) => (typeof x === "string" ? x : "hl" in x ? x.hl : "")).join("")}>
        <ol className="shelf-track flex w-max gap-4 px-5 sm:gap-6 sm:px-10">
          {chapters.map((id) => (
            <li key={id} className="w-52 sm:w-72">
              <Image
                src={`/gemfire/maps/${id}.webp`}
                alt=""
                width={540}
                height={600}
                unoptimized
                loading="lazy"
                className="aspect-[9/10] w-full rounded-3xl object-cover"
              />
              <p className="heading mt-4">{game.chapters[id]}</p>
            </li>
          ))}
        </ol>
      </div>

      <ul className="wrap mt-24 grid grid-cols-4 items-end gap-x-3 gap-y-10 sm:grid-cols-7 sm:gap-x-6">
        {bosses.map((id) => (
          <li key={id} className="hop text-center">
            <Image
              src={`/gemfire/bosses/${id}.webp`}
              alt=""
              width={240}
              height={390}
              unoptimized
              loading="lazy"
              className="mx-auto w-full max-w-36"
            />
            <p className="mt-3 text-[0.72rem] font-bold leading-tight sm:text-sm">{game.bosses[id]}</p>
          </li>
        ))}
      </ul>

      <div className="wrap mt-20 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {[game.endless, game.shuffle].map((track) => (
          <div key={track.name} className="reveal border-t-[0.9rem] border-gem pt-7">
            <h3 className="heading text-2xl!">{track.name}</h3>
            <p className="mt-3 max-w-md text-ink-2">{track.tagline}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Everyone you can bring along. */
export async function Companions() {
  const { t, game } = await getText();
  const c = t.gemfire.companions;

  return (
    <section className="panel bg-[#ffb31a] text-ink">
      <div className="wrap band">
        <Opening title={[c.title]} body={c.body} />
        <ul className="mt-14 grid grid-cols-4 gap-x-2 gap-y-5 sm:grid-cols-6 lg:grid-cols-8">
          {companions.map((id) => (
            <li key={id} className="hop text-center">
              <Image
                src={`/gemfire/companions/${id}.webp`}
                alt=""
                width={240}
                height={240}
                unoptimized
                loading="lazy"
                className="mx-auto w-full max-w-32"
              />
              <p className="mt-1 text-sm font-semibold">{game.companions[id]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Get() {
  return (
    <GetIt game="gemfire" site={gemfire}>
      <div className="-mb-1 flex items-end justify-center gap-1 self-end sm:gap-4" aria-hidden>
        {["ember", "cleaver", "rime", "beacon"].map((id) => (
          <Image key={id} src={`/gemfire/turrets/${id}.webp`} alt="" width={160} height={200} unoptimized className="min-w-0 w-1/4 max-w-40" />
        ))}
      </div>
    </GetIt>
  );
}
