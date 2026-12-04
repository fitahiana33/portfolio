import type { Locale } from "@/config/i18n";
import en from "@/locales/en/common.json";
import fr from "@/locales/fr/common.json";

export type Dictionary = typeof en;
const dictionaries = { en, fr } satisfies Record<Locale, Dictionary>;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
