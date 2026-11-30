// Type-checks translation keys: t("…") with a key that isn't in en.json is a compile error.
import "i18next";
import type en from "./locales/en.json";

declare module "i18next" {
  interface CustomTypeOptions {
    resources: { translation: typeof en };
  }
}
