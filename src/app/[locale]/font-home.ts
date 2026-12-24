import localFont from "next/font/local";

// Accueil seulement : le sous-titre est en Clash Semibold, très visible, donc préchargée ici.
// next/font précharge par page : la déclarer dans app/fonts.ts ralentirait toutes les autres.
export const clashSemibold = localFont({
  src: [{ path: "../fonts/ClashDisplay-Semibold.woff2", weight: "600", style: "normal" }],
  declarations: [{ prop: "font-family", value: "Clash Display" }],
  adjustFontFallback: false,
  display: "swap",
});
