import { Chakra_Petch, Space_Grotesk } from "next/font/google";

/* The admin pages' own faces: the public site's (src/app/fonts.ts) is not loaded here. */
const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** The class list `<html>` carries on every admin page. */
export const fontClasses = `${chakra.variable} ${grotesk.variable} h-full antialiased`;
