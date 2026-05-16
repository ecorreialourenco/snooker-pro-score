import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { DEFAULT_LOCALE } from "@/constants/locale";

import { enGB } from "./translations/en-GB";
import { ptPT } from "./translations/pt-PT";

const resources = {
  "pt-PT": {
    translation: ptPT,
  },
  "en-GB": {
    translation: enGB,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  compatibilityJSON: "v3",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
