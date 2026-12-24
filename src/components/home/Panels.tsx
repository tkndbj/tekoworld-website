import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import bashLogo from "../../../public/beat-bash/logo.webp";
import gemLogo from "../../../public/gemfire/logo.webp";
import { Arrow } from "@/components/ui/Arrow";
import { Clip } from "@/components/ui/Clip";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { localePath } from "@/i18n/locales";
import { getText } from "@/i18n/server";
import { levels } from "@/lib/beat-bash";
import { beatBash, gemfire } from "@/lib/site";

/** Gemfire's stop: its blue, its battle in a phone, and two of its bosses waiting at the gate. */
export async function GemfirePanel() {
  const { locale, t } = await getText();

  return (
    <ViewTransition name="panel-gemfire" share="panel-morph" default="none">
      <section data-panel="gem" className="panel panel-gem">
        <div className="wrap grid gap-x-10 lg:min-h-[47rem] lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start justify-center py-16 sm:py-20 lg:py-24">
            <Image src={gemLogo} alt={gemfire.name} sizes="26rem" className="w-[min(26rem,82%)]" />
            <h2 className="title mt-9 max-w-xl">{t.gemfire.pitch}</h2>
            <p className="mt-6 font-semibold">{t.home.games.gemfire.status}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={localePath(locale, gemfire.path)} className="btn btn-white">
                {t.home.games.view}
                <Arrow />
              </Link>
              <StoreButtons game={gemfire} />
            </div>
          </div>

          <div className="relative h-[27rem] sm:h-[34rem] lg:h-auto">
            <div className="device absolute left-1/2 top-0 aspect-[9/19.5] w-[15.5rem] -translate-x-1/2 sm:w-[20rem] lg:top-20">
              <Clip name="gemfire-match" label={t.home.games.gemfire.alt} words={t.clip} />
            </div>
            <Image
              src="/gemfire/bosses/gorgon.webp"
              alt=""
              width={240}
              height={390}
              unoptimized
              className="absolute -bottom-4 left-0 w-[7.5rem] sm:w-[11rem] lg:left-2"
            />
            <Image
              src="/gemfire/bosses/thunder.webp"
              alt=""
              width={240}
              height={390}
              unoptimized
              className="absolute -bottom-4 right-0 w-[7.5rem] sm:w-[11rem] lg:right-0"
            />
          </div>
        </div>
      </section>
    </ViewTransition>
  );
}

/** Beat Bash's stop: its pink, and a shelf of its levels' covers that slides as you pass. */
export async function BeatBashPanel() {
  const { locale, t } = await getText();
  const shelf = levels.filter((_, i) => i % 2 === 1).slice(0, 20);

  return (
    <ViewTransition name="panel-beat-bash" share="panel-morph" default="none">
      <section data-panel="bash" className="panel panel-bash">
        <div className="wrap grid items-center gap-x-14 gap-y-10 pt-16 sm:pt-20 lg:grid-cols-[auto_1fr] lg:pt-24">
          <Image src={bashLogo} alt={beatBash.name} sizes="24rem" className="w-[min(24rem,72%)] lg:w-[24rem]" />
          <div>
            <h2 className="title">{t.beatBash.pitch}</h2>
            <p className="mt-6 font-semibold">{t.home.games.beatBash.status}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={localePath(locale, beatBash.path)} className="btn btn-white">
                {t.home.games.view}
                <Arrow />
              </Link>
              <StoreButtons game={beatBash} />
            </div>
          </div>
        </div>

        <div className="overflow-hidden py-16 sm:py-20">
          <ul className="shelf-track flex w-max gap-4 px-5 sm:gap-6 sm:px-10" aria-hidden>
            {shelf.map((level) => (
              <li key={level.id} className="w-44 shrink-0 sm:w-72">
                <span className="cover">
                  <Image src={level.cover} alt="" width={560} height={560} unoptimized />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ViewTransition>
  );
}
