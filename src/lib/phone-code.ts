// Telefon je na webu jen pro lidi: do HTML jde zakódovaný a skutečné číslo
// se poskládá až v prohlížeči (lib/phone.ts). Roboti, kteří sbírají čísla z HTML, ho tak nenajdou.

/** Číslo → nečitelný kód (obrácené a v base64). */
export function encodePhone(phone: string): string {
  return btoa([...phone].reverse().join(""));
}

/** Kód → číslo. */
export function decodePhone(code: string): string {
  try {
    return [...atob(code)].reverse().join("");
  } catch {
    return "";
  }
}
