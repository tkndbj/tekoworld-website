"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { basePath, localeInfo, localePath, locales, type Locale } from "@/i18n/locales";

/** sessionStorage key: the reader has chosen, or declined, a language in this tab. */
export const LANGUAGE_CHOSEN = "tekoworld.language-chosen";

/** A reader who picks a language has answered the suggestion; do not ask again in this tab. */
function rememberChoice() {
  try {
    sessionStorage.setItem(LANGUAGE_CHOSEN, "1");
  } catch {
    // Storage refused: the suggestion may come back, which is harmless.
  }
}

/** The address of the page being read, in another language, keeping its #section. */
export function useLocaleHref() {
  const pathname = usePathname();
  const { path } = basePath(pathname);
  const hash = useSyncExternalStore(onHashChange, readHash, noHash);

  return (locale: Locale) => `${localePath(locale, path)}${hash}`;
}

function onHashChange(changed: () => void) {
  window.addEventListener("hashchange", changed);
  return () => window.removeEventListener("hashchange", changed);
}

const readHash = () => window.location.hash;
const noHash = () => "";

/**
 * The language chooser: every language named in itself, so a reader finds theirs without
 * reading the one the page is in.
 *
 * Plain anchors rather than client-side links. Changing language changes `<html lang>`,
 * which is what CSS capitalisation (Turkish i to İ) and screen readers read, and a full
 * load is the one way that is guaranteed to be right.
 */
export function LanguageMenu({
  current,
  label,
  variant = "header",
}: {
  current: Locale;
  label: string;
  variant?: "header" | "list";
}) {
  const href = useLocaleHref();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "list") {
    return (
      <ul className="grid grid-cols-2 gap-x-6 gap-y-1" aria-label={label}>
        {locales.map((l) => (
          <li key={l}>
            <a
              href={href(l)}
              hrefLang={localeInfo[l].tag}
              lang={localeInfo[l].tag}
              onClick={rememberChoice}
              aria-current={l === current ? "true" : undefined}
              className={`inline-block py-1.5 transition-opacity hover:opacity-100 ${
                l === current ? "font-bold" : "opacity-70"
              }`}
            >
              {localeInfo[l].name}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex h-11 items-center gap-2 rounded-xl bg-wash px-3.5 text-[0.95rem] font-semibold transition-colors hover:bg-line"
      >
        <Globe />
        <span className="uppercase">{current}</span>
        <span className="sr-only">{label}</span>
      </button>

      {/* Always in the page, so it can ease open and shut; hidden from everyone while shut. */}
      <div
        className={`absolute right-0 top-full z-[60] mt-2 w-56 origin-top-right rounded-2xl bg-ink p-2 text-white shadow-2xl transition-[opacity,scale,visibility] duration-200 ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        <ul aria-label={label}>
          {locales.map((l) => (
            <li key={l}>
              <a
                href={href(l)}
                hrefLang={localeInfo[l].tag}
                lang={localeInfo[l].tag}
                onClick={rememberChoice}
                aria-current={l === current ? "true" : undefined}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.95rem] font-semibold transition-colors hover:bg-white/12"
              >
                {localeInfo[l].name}
                {l === current ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                    <path d="m2 7.5 3.5 3.5L12 3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Globe() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="8" cy="8" r="6.3" />
      <path d="M1.8 8h12.4M8 1.7c1.8 1.9 2.7 4 2.7 6.3S9.8 12.4 8 14.3C6.2 12.4 5.3 10.3 5.3 8S6.2 3.6 8 1.7Z" />
    </svg>
  );
}
