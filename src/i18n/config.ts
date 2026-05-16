import i18n from "i18next";
import { initReactI18next } from "react-i18next";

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
  lng: "en-GB",
  fallbackLng: "en-GB",
  compatibilityJSON: "v3",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
