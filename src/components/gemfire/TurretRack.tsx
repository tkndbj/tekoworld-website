"use client";

import Image from "next/image";
import { useState } from "react";

type Turret = { id: string; name: string; note: string };

/** The game's thirty turrets on their shelves. Pick one and it steps forward and says what it does. */
export function TurretRack({ tiers }: { tiers: { name: string; turrets: Turret[] }[] }) {
  const all = tiers.flatMap((tier) => tier.turrets);
  const [picked, setPicked] = useState("pyre");
  const shown = all.find((x) => x.id === picked) ?? all[0];

  return (
    <div className="grid gap-x-14 gap-y-10 *:min-w-0 lg:grid-cols-[1fr_1.75fr]">
      <div
        aria-live="polite"
        className="flex items-center gap-6 rounded-[2rem] bg-gem p-6 text-white sm:p-9 lg:flex-col lg:items-start lg:justify-between lg:rounded-[2.5rem]"
      >
        <Image
          key={shown.id}
          src={`/gemfire/turrets/${shown.id}.webp`}
          alt=""
          width={160}
          height={200}
          unoptimized
          className="turret-in w-24 shrink-0 sm:w-36 lg:mx-auto lg:mt-4 lg:w-52"
        />
        <div className="min-w-0 lg:min-h-36">
          <p className="title hyphens-auto text-[clamp(1.6rem,3vw,2.6rem)]!">{shown.name}</p>
          <p className="mt-2 max-w-xs lg:text-lg">{shown.note}</p>
        </div>
      </div>

      <div className="space-y-8">
        {tiers.map((tier) => (
          <div key={tier.name}>
            <h3 className="mb-3 font-bold">{tier.name}</h3>
            <ul className="grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-1.5">
              {tier.turrets.map((x) => (
                <li key={x.id}>
                  <button
                    type="button"
                    aria-pressed={x.id === picked}
                    aria-label={x.name}
                    onClick={() => setPicked(x.id)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(x.id)}
                    className={`block w-full rounded-2xl px-1.5 pb-2 pt-3 transition-[background-color,translate] duration-300 ${
                      x.id === picked ? "-translate-y-1.5 bg-gem" : "bg-white hover:bg-white"
                    }`}
                  >
                    <Image
                      src={`/gemfire/turrets/${x.id}.webp`}
                      alt=""
                      width={160}
                      height={200}
                      unoptimized
                      className="mx-auto w-full max-w-14"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
