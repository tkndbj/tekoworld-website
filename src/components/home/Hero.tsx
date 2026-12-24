import Link from "next/link";
import { Clip } from "@/components/ui/Clip";
import { localePath } from "@/i18n/locales";
import { getText } from "@/i18n/server";
import { beatBash, gemfire } from "@/lib/site";

/**
 * The slogan, and the two lines you can take from it. The rails under the headline are links;
 * LineMap draws the colour through them, behind the phones and down to each game's panel.
 */
export async function Hero() {
  const { locale, t } = await getText();
  const h = t.home.hero;

  return (
    <section className="wrap relative grid gap-x-10 gap-y-12 pb-20 pt-8 sm:pt-14 lg:min-h-[min(calc(100svh-4.5rem),56rem)] lg:grid-cols-[1.32fr_1fr] lg:pb-28">
      <div className="flex flex-col">
        <h1 className="display">{h.title}</h1>
        <p className="lede mt-7 max-w-[34rem] text-ink-2">{h.body}</p>

        <div className="mt-12 lg:mb-4 lg:mt-auto lg:pt-14">
          <Link href={localePath(locale, gemfire.path)} className="group block w-fit">
            <span className="mb-3 block">
              <span className="heading block">{gemfire.name}</span>
              <span className="text-ink-2">{t.gemfire.genre}</span>
            </span>
            <span data-rail="gem" className="block w-[1.65rem]">
              <span className="station" />
            </span>
          </Link>
          <Link href={localePath(locale, beatBash.path)} className="group mt-1.5 block w-fit">
            <span data-rail="bash" className="block w-[1.65rem]">
              <span className="station" />
            </span>
            {/* On a phone the line turns down right here, so its name stands on the far side of it. */}
            <span className="mt-3 block max-sm:ml-[calc(25vw+0.6rem)]">
              <span className="heading block">{beatBash.name}</span>
              <span className="text-ink-2">{t.beatBash.genre}</span>
            </span>
          </Link>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[34rem] grid-cols-2 items-start gap-4 sm:gap-7 lg:mx-0 lg:max-w-none">
        <div data-stop="bash" className="device mt-14 aspect-[9/17] lg:mt-28">
          <Clip name="beatbash-tower" label={`${beatBash.name}: ${t.beatBash.pitch}`} words={t.clip} eager />
        </div>
        <div data-stop="gem" className="device aspect-[9/17]">
          <Clip name="gemfire-power" label={`${gemfire.name}: ${t.gemfire.pitch}`} words={t.clip} eager />
        </div>
      </div>
    </section>
  );
}
