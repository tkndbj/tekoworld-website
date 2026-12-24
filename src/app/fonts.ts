import { Mona_Sans } from "next/font/google";

/*
 * One family for the whole site. Mona Sans has a width axis, so headings are the same letters
 * set wide and heavy (beside the studio's own wide wordmark) and long text is set at normal
 * width. The widths are in globals.css.
 *
 * `latin-ext` is not optional: Turkish (ş ğ ı İ) and Polish (ą ę ł ń ś ź ż) are outside
 * `latin`, and without it those letters fall back to a system face in the middle of a word.
 */
const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

/** The class list `<html>` carries on every public page. */
export const fontClasses = `${mona.variable} antialiased`;

/**
 * Marks the document as scripted before first paint, which is what the
 * scroll-reveal rules key off. Inline and synchronous on purpose: as a
 * deferred module it would run after paint and every section would
 * visibly blink out and back in.
 */
export const markScripted = `document.documentElement.classList.add('js')`;
