"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A loop of real play: silent, cut from a recording of a run (public/video).
 *
 * It downloads nothing but its first frame until it is close to the window, plays only while it
 * is on screen, and can always be stopped with its button. A reader who asked for less motion
 * gets the still, and the button starts it.
 */
export function Clip({
  name,
  label,
  words,
  active = true,
  eager = false,
}: {
  /** The file in public/video, without its extension. */
  name: string;
  label: string;
  words: { play: string; pause: string };
  /** A clip stacked under another is not the active one, and waits. */
  active?: boolean;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  /** What the reader asked for; null until they press the button. */
  const [asked, setAsked] = useState<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const loader = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), {
      rootMargin: "60% 0px",
    });
    const player = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 });
    loader.observe(el);
    player.observe(el);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !near) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wanted = asked ? asked === "play" : !calm;
    if (wanted && seen && active) el.play().catch(() => {});
    else el.pause();
  }, [near, seen, active, asked]);

  return (
    <>
      <video
        ref={ref}
        src={near ? `/video/${name}.mp4` : undefined}
        poster={`/video/${name}.webp`}
        muted
        loop
        playsInline
        preload={eager ? "auto" : "metadata"}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {active ? (
        <button
          type="button"
          className="device-toggle"
          data-paused={!playing}
          aria-label={playing ? words.pause : words.play}
          onClick={() => setAsked(playing ? "pause" : "play")}
        >
          <PlayGlyph playing={playing} />
        </button>
      ) : null}
    </>
  );
}

export function PlayGlyph({ playing, size = 16 }: { playing: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      {playing ? <path d="M3 2h3.6v12H3zM9.4 2H13v12H9.400z" /> : <path d="M3.5 1.5 14 8 3.5 14.500z" />}
    </svg>
  );
}
