import { Fraunces, Source_Sans_3 } from "next/font/google";

export const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

export const bodyFont = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
});
