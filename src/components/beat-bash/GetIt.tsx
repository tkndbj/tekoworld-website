import Image from "next/image";
import banner from "../../../public/beat-bash/banner-sm.webp";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { getText } from "@/i18n/server";
import { beatBash } from "@/lib/site";

/** The closing call to action: the key art on its night stage, the name and the store buttons beside it. */
export async function GetIt() {
  const { t } = await getText();
  const b = t.beatBash;

  return (
    <section id="get" className="relative scroll-mt-20 overflow-hidden pb-28 sm:pb-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="reveal stage-panel grid items-center lg:grid-cols-[1fr_1fr]">
          <div className="relative order-2 px-6 py-12 sm:px-12 sm:py-16 lg:order-1">
            <p className="kicker" style={{ color: "var(--bb-cyan)" }}>
              {b.getIt.kicker}
            </p>
            <h2 className="font-beat text-beat mt-4 text-5xl sm:text-7xl">{beatBash.name}</h2>
            <p className="mt-4 max-w-md text-lg font-medium text-ink">
              {b.pitch} {b.getIt.free}
            </p>
            <StoreButtons game={beatBash} className="mt-8" size="btn-lg" />
          </div>
          <div className="relative order-1 aspect-[16/9] lg:order-2 lg:aspect-auto lg:h-full">
            <Image
              src={banner}
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
