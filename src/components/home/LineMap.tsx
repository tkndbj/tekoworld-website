"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Point = [number, number];
type Lines = { w: number; h: number; gem: string; bash: string; next: string };

/** A polyline with every corner rounded to `r`, the way a metro map turns. */
function route(points: Point[], r: number): string {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const a = Math.hypot(x - px, y - py);
    const b = Math.hypot(nx - x, ny - y);
    const c = Math.min(r, a / 2, b / 2);
    if (!a || !b) continue;
    d += `L${x - ((x - px) / a) * c} ${y - ((y - py) / a) * c}Q${x} ${y} ${x + ((nx - x) / b) * c} ${y + ((ny - y) / b) * c}`;
  }
  const [ex, ey] = points[points.length - 1];
  return `${d}L${ex} ${ey}`;
}

/**
 * The front page's two lines. Each comes in from the left edge under the headline, passes
 * behind its game's phone and runs down into that game's panel, which is the same colour: the
 * line becomes the place. A third, dashed, leaves the last panel for the game that is not
 * built yet, as a map draws a line that is only planned.
 *
 * Nothing is placed by hand. The page marks the things a line has to meet (`data-rail`,
 * `data-stop`, `data-panel`) and the routes are measured from them, so they hold at any width
 * and in any language. Purely decorative: without script the page simply has no lines.
 */
export function LineMap() {
  const root = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Lines | null>(null);

  useEffect(() => {
    const el = root.current;
    const page = el?.parentElement;
    if (!el || !page) return;

    const measure = () => {
      const base = page.getBoundingClientRect();
      const box = (selector: string) => {
        const r = page.querySelector(selector)?.getBoundingClientRect();
        return r
          ? { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2, top: r.top - base.top, bottom: r.bottom - base.top }
          : null;
      };
      const [gr, br, gs, bs, gp, bp, next] = [
        "[data-rail=gem]", "[data-rail=bash]", "[data-stop=gem]", "[data-stop=bash]",
        "[data-panel=gem]", "[data-panel=bash]", "[data-stop=next]",
      ].map(box);
      if (!gr || !br || !gs || !bs || !gp || !bp || !next) return;
      const r = Math.min(64, base.width * 0.08);
      setLines({
        w: base.width,
        h: base.height,
        gem: route([[-30, gr.y], [gs.x, gr.y], [gs.x, gp.top + 80]], r),
        bash: route([[-30, br.y], [bs.x, br.y], [bs.x, bp.top + 80]], r),
        next: route([[next.x, bp.bottom - 80], [next.x, next.y]], r),
      });
    };

    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(page);
    return () => watch.disconnect();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className="linemap pointer-events-none absolute inset-0 overflow-hidden [--track:0.95rem] sm:[--track:1.4rem]"
    >
      {lines ? (
        <>
          <svg width={lines.w} height={lines.h} className="absolute inset-0 max-w-none">
            <Drawn d={lines.gem} stroke="var(--gem)" delay={150} />
            <Drawn d={lines.bash} stroke="var(--bash)" delay={320} />
            <path d={lines.next} stroke="var(--line-2)" strokeDasharray="20 14" />
          </svg>
          <Rider d={lines.gem} src="/gemfire/gems/blue.webp" delay={2600} />
          <Rider d={lines.bash} src="/beat-bash/skins/neon.webp" delay={5200} />
        </>
      ) : null}
    </div>
  );
}

/** A line that draws itself once, from the edge of the page to its panel. */
function Drawn({ d, stroke, delay }: { d: string; stroke: string; delay: number }) {
  const ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = ref.current;
    if (!path || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const length = path.getTotalLength();
    const drawing = path.animate(
      [
        { strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
        { strokeDasharray: `${length} ${length}`, strokeDashoffset: 0 },
      ],
      { duration: 1900, delay, easing: "cubic-bezier(0.6, 0, 0.15, 1)", fill: "backwards" }
    );
    return () => drawing.cancel();
    // Once, on arrival: a resize moves the line without drawing it again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <path ref={ref} d={d} stroke={stroke} />;
}

/** A gem on Gemfire's line, a cube on Beat Bash's: they ride by every few seconds. */
function Rider({ d, src, delay }: { d: string; src: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const riding = el.animate(
      [
        { offsetDistance: "0%", opacity: 1 },
        { offsetDistance: "100%", opacity: 1, offset: 0.55 },
        { offsetDistance: "100%", opacity: 1 },
      ],
      { duration: 9000, delay, iterations: Infinity, easing: "linear" }
    );
    return () => riding.cancel();
  }, [delay]);

  return (
    <div
      ref={ref}
      className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full border-[0.3rem] border-ink bg-white opacity-0 sm:h-13 sm:w-13"
      style={{ offsetPath: `path("${d}")`, offsetRotate: "0deg" }}
    >
      <Image src={src} alt="" width={56} height={56} unoptimized className="w-[72%]" />
    </div>
  );
}
