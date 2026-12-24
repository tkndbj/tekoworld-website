"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PlayGlyph } from "@/components/ui/Clip";
import type { Level } from "@/lib/beat-bash";

/**
 * Every level as the record it is: press a cover and thirty seconds of its song play, with the
 * bar at the foot of the window saying what is on and how far it has got. One song at a time;
 * nothing is downloaded until a cover is pressed.
 */
export function SongWall({
  worlds,
  words,
}: {
  worlds: { id: string; name: string; island: string; body: string; levels: readonly Level[] }[];
  words: { listen: string; stop: string };
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState<Level | null>(null);
  const [playing, setPlaying] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const el = audio.current;
      if (el && bar.current) bar.current.style.transform = `scaleX(${el.duration ? el.currentTime / el.duration : 0})`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const stop = () => {
    audio.current?.pause();
    setPlaying(false);
  };

  const press = (level: Level) => {
    const el = audio.current;
    if (!el) return;
    if (playing && on?.id === level.id) return stop();
    if (on?.id !== level.id) el.src = level.song;
    else el.currentTime = 0;
    setOn(level);
    setPlaying(true);
    // A newer press can cut a load short; the newest one is what counts.
    el.play().catch((e: DOMException) => {
      if (e.name !== "AbortError") setPlaying(false);
    });
  };

  return (
    <>
      <audio ref={audio} preload="none" onEnded={() => setPlaying(false)} />
      <div className="mt-16 space-y-24">
        {worlds.map((world) => (
          <div key={world.id}>
            <div className="mb-10 flex flex-col gap-x-10 gap-y-6 sm:flex-row sm:items-center">
              <Image src={world.island} alt="" width={640} height={940} unoptimized loading="lazy" className="h-52 w-auto self-start sm:h-64" />
              <div>
                <h3 className="title">{world.name}</h3>
                <p className="lede mt-4 max-w-lg text-white/80">{world.body}</p>
              </div>
            </div>
            <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-4 lg:grid-cols-8">
              {world.levels.map((level) => {
                const current = playing && on?.id === level.id;
                return (
                  <li key={level.id}>
                    <button
                      type="button"
                      onClick={() => press(level)}
                      aria-pressed={current}
                      aria-label={`${current ? words.stop : words.listen}: ${level.name}`}
                      className={`cover group w-full transition-shadow duration-300 ${current ? "shadow-[0_0_0_4px_var(--sun)]" : ""}`}
                    >
                      <Image src={level.cover} alt="" width={560} height={560} unoptimized loading="lazy" />
                      <span
                        className={`absolute inset-0 grid place-items-center bg-night/45 transition-opacity duration-300 ${
                          current ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                        }`}
                      >
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-sun text-ink">
                          <PlayGlyph playing={current} size={18} />
                        </span>
                      </span>
                    </button>
                    <p className="mt-2 text-sm font-semibold leading-tight">{level.name}</p>
                    <p className="text-sm text-white/65">
                      {level.bpm[0] === level.bpm[1] ? level.bpm[0] : `${level.bpm[0]}–${level.bpm[1]}`} BPM
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div
        inert={!playing}
        className={`fixed inset-x-3 bottom-3 z-[55] mx-auto max-w-md overflow-hidden rounded-2xl bg-white text-ink shadow-2xl transition-[translate,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,0.8,0.24,1)] ${
          playing ? "visible translate-y-0 opacity-100" : "invisible translate-y-[130%] opacity-0"
        }`}
      >
        <div className="flex items-center gap-4 p-2.5">
          {on ? <Image src={on.cover} alt="" width={112} height={112} unoptimized className="h-14 w-14 rounded-xl" /> : <span className="h-14" />}
          <p className="min-w-0 flex-1">
            <span className="block truncate font-bold">{on?.name}</span>
            <span className="block text-sm text-ink-2">{on ? `${on.bpm[0]} BPM` : null}</span>
          </p>
          <button
            type="button"
            onClick={stop}
            aria-label={words.stop}
            className="mr-1 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-bash"
          >
            <PlayGlyph playing />
          </button>
        </div>
        <span className="block h-1.5 bg-line">
          <span ref={bar} className="block h-full origin-left bg-bash" style={{ transform: "scaleX(0)" }} />
        </span>
      </div>
    </>
  );
}
