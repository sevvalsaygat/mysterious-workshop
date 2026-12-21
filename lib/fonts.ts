import localFont from "next/font/local";

// The fonts are served from our own files (assets/fonts), trimmed to the
// characters the site uses: basic Latin, Turkish letters and a few signs
// (₺, ·, –, arrows). One file per font instead of Google's latin + latin-ext
// pair, about half the weight. How the files were made: assets/fonts/README.md

// Headings: Fraunces (variable: weight + "opsz", which makes the letters
// thinner and narrower in big titles).
export const fraunces = localFont({
  src: "../assets/fonts/Fraunces.woff2",
  weight: "300 900",
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

// Body text: Manrope (variable).
export const manrope = localFont({
  src: "../assets/fonts/Manrope.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});
