// Translations. Every language lives in src/locales/<code>.json (en.json is the source, the
// others are added by translators through Weblate). Driftpost uses the first of the
// browser's preferred languages it has, and English otherwise.

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const files = import.meta.glob<{ default: Record<string, unknown> }>("./locales/*.json", { eager: true });
const resources = Object.fromEntries(
  Object.entries(files).map(([path, file]) => [path.match(/([\w-]+)\.json$/)![1], { translation: file.default }]),
);

function preferredLanguage(): string {
  const available = Object.keys(resources);
  for (const tag of navigator.languages ?? [navigator.language]) {
    if (available.includes(tag)) return tag;
    const base = tag.split("-")[0];
    if (available.includes(base)) return base;
  }
  return "en";
}

void i18n.use(initReactI18next).init({
  resources,
  lng: preferredLanguage(),
  fallbackLng: "en",
  initAsync: false,
  interpolation: { escapeValue: false }, // React escapes already
});
document.documentElement.lang = i18n.language;

export default i18n;
