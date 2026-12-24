"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LanguageMenu } from "@/components/ui/LanguageMenu";
import { Letters } from "@/components/ui/Wordmark";
import type { Locale } from "@/i18n/locales";

/**
 * The small-screen menu.
 *
 * A dialog that slides down over the whole page, because it covers the page and
 * should behave like it: Escape closes it, the background does not scroll under
 * it, and focus cannot wander out into the page behind. Navigating closes it,
 * which matters here because most of the links are anchors on the page you are
 * already looking at.
 */
export function MobileNav({
  items,
  current,
  words,
}: {
  items: readonly { href: string; label: string; minor?: boolean }[];
  current: Locale;
  words: { menu: string; open: string; close: string; language: string };
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Close on a real navigation. Adjusting state during render rather than in an
  // effect: the menu must be gone in the same commit that paints the new page,
  // and an effect would let the old panel show over it for a frame. The links
  // close it themselves too - this is what catches the back button.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    // Once the menu has begun to slide in: until then it is still hidden and cannot take focus.
    const focus = setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus(), 80);

    return () => {
      clearTimeout(focus);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="ml-auto grid h-11 w-11 place-items-center rounded-xl bg-wash transition-colors hover:bg-line lg:hidden"
      >
        <span className="sr-only">{words.open}</span>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
          <path d="M2 6.5h16M2 13.5h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </button>

      {/* Always in the page, so it can slide; inert and hidden from everyone while shut. */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={words.menu}
        inert={!open}
        className={`fixed inset-0 z-[60] flex h-dvh flex-col overflow-y-auto bg-ink text-white transition-[translate,visibility] duration-500 ease-[cubic-bezier(0.22,0.8,0.24,1)] lg:hidden ${
          open ? "visible translate-y-0" : "invisible -translate-y-full"
        }`}
      >
        <div className="flex min-h-18 items-center justify-between px-5">
          <Letters className="h-[0.86rem] w-auto" />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
            className="grid h-11 w-11 place-items-center rounded-xl bg-white/12 transition-colors hover:bg-white/25"
          >
            <span className="sr-only">{words.close}</span>
            <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden>
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <ul className="flex flex-col px-5 pt-6">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={item.minor ? "block py-2 text-white/75" : "title block py-2"}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto px-5 pb-8 pt-10">
          <p className="mb-2 font-bold">{words.language}</p>
          <LanguageMenu current={current} label={words.language} variant="list" />
        </div>
      </div>
    </>
  );
}
