import Image from "next/image";
import banner from "../../../public/beat-bash/banner.webp";
import { Tilt } from "@/components/ui/Tilt";
import { getText } from "@/i18n/server";

/** The key art, full width on its own night stage: the logo beside the first tower. */
export async function Showcase() {
  const { t } = await getText();

  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Tilt className="reveal" max={4}>
          <div className="stage-panel">
            <span className="tilt-light" />
            <Image
              src={banner}
              alt={t.beatBash.hero.bannerAlt}
              sizes="(min-width: 1280px) 80rem, 100vw"
              className="block h-auto w-full"
            />
          </div>
        </Tilt>
      </div>
    </section>
  );
}
