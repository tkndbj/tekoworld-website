"use client";

import { useEffect, useRef, useState } from "react";
import { Clip } from "@/components/ui/Clip";

type Step = { id: string; title: string; body: string; clip: string };

/**
 * How a game plays, told by one phone: it stays put while the steps scroll past it, and its
 * footage changes to the step being read. On a small screen each step carries its own phone.
 */
export function Steps({ steps, words }: { steps: Step[]; words: { play: string; pause: string } }) {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    items.current.forEach((el) => el && watch.observe(el));
    return () => watch.disconnect();
  }, []);

  return (
    <div className="grid gap-x-16 lg:grid-cols-[1.2fr_1fr]">
      <ol className="space-y-20 lg:space-y-0">
        {steps.map((s, i) => (
          <li
            key={s.id}
            ref={(el) => {
              items.current[i] = el;
            }}
            data-step={i}
            className={`transition-opacity duration-500 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center ${
              i === active ? "" : "lg:opacity-25"
            }`}
          >
            <h3 className="title">{s.title}</h3>
            <p className="lede mt-5 max-w-xl text-ink-2">{s.body}</p>
            <div className="device mt-9 aspect-[9/17] w-[min(19rem,82%)] lg:hidden">
              <Clip name={s.clip} label={s.title} words={words} />
            </div>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh+2.25rem-min(22rem,39vh))]">
          <div className="device mx-auto aspect-[9/17] h-[min(44rem,78vh)]">
            {steps.map((s, i) => (
              <div
                key={s.id}
                aria-hidden={i !== active}
                className={`absolute inset-0 transition-opacity duration-500 [&>video]:h-full [&>video]:w-full [&>video]:rounded-[2.3rem] [&>video]:object-cover ${
                  i === active ? "z-10 opacity-100" : "opacity-0"
                }`}
              >
                <Clip name={s.clip} label={s.title} words={words} active={i === active} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
