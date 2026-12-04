// Translations. Every language lives in src/locales/<code>.json (en.json is the source, the
// others are added by translators through Weblate). Driftpost uses the first of the
// browser's preferred languages it has, and English otherwise.

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const files = import.meta.glob<{ default: Record<string, unknown> }>("./locales/*.json", { eager: true });
const resources = Object.fromEntries(
  Object.entries(files).map(([path, file]) => [path.match(/([\w-]+)\.json$/)![1], { translation: file.default }]),
);

// Browsers that say plain Norwegian mean Bokmål in practice. Chinese browsers send a region,
// not a script: mainland China and Singapore write Simplified, Taiwan, Hong Kong and Macau
// Traditional.
const ALIASES: Record<string, string> = {
  no: "nb",
  zh: "zh-Hans",
  "zh-CN": "zh-Hans",
  "zh-SG": "zh-Hans",
  "zh-TW": "zh-Hant",
  "zh-HK": "zh-Hant",
  "zh-MO": "zh-Hant",
};

function preferredLanguage(): string {
  const available = Object.keys(resources);
  for (const tag of navigator.languages ?? [navigator.language]) {
    // Try the full tag, then shorter ones: "sr-Latn-RS" → "sr-Latn" → "sr".
    const parts = tag.split("-");
    for (let n = parts.length; n > 0; n--) {
      const candidate = parts.slice(0, n).join("-");
      const code = ALIASES[candidate] ?? candidate;
      if (available.includes(code)) return code;
    }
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
