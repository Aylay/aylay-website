// Lien vers beavers-agency.fr dans la langue de la page (les chemins diffèrent en anglais).
export function beavers(locale: string, fr = "/", en = "") {
  return `https://beavers-agency.fr${locale === "en" ? `/en${en}` : fr}`;
}
