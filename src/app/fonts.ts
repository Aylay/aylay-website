import localFont from "next/font/local";

// Seules les deux graisses du haut de page sont préchargées : précharger tout retarde le LCP.
// Les familles sont nommées ici ; leurs polices de secours sont réglées dans globals.css.
export const clashBold = localFont({
  src: [{ path: "./fonts/ClashDisplay-Bold.woff2", weight: "700", style: "normal" }],
  declarations: [{ prop: "font-family", value: "Clash Display" }],
  adjustFontFallback: false,
  display: "swap",
});

export const generalRegular = localFont({
  src: [{ path: "./fonts/GeneralSans-Regular.woff2", weight: "400", style: "normal" }],
  declarations: [{ prop: "font-family", value: "General Sans" }],
  adjustFontFallback: false,
  display: "swap",
});

export const clashRest = localFont({
  src: [{ path: "./fonts/ClashDisplay-Semibold.woff2", weight: "600", style: "normal" }],
  declarations: [{ prop: "font-family", value: "Clash Display" }],
  adjustFontFallback: false,
  display: "swap",
  preload: false,
});

export const generalRest = localFont({
  src: [
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
  ],
  declarations: [{ prop: "font-family", value: "General Sans" }],
  adjustFontFallback: false,
  display: "swap",
  preload: false,
});

export const spaceMono = localFont({
  src: [
    { path: "./fonts/SpaceMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/SpaceMono-Bold.woff2", weight: "700", style: "normal" },
  ],
  declarations: [{ prop: "font-family", value: "Space Mono" }],
  adjustFontFallback: false,
  display: "swap",
  preload: false,
});
