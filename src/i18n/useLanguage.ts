import { useTranslation } from "react-i18next";
import { useSnooker } from "../context/SnookerContext";

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const context = useSnooker();

  const changeLanguage = async (lang: string) => {
    await i18n.changeLanguage(lang);
    if (context?.setLanguage) {
      context.setLanguage(lang);
    }
  };

  return {
    currentLanguage: i18n.language,
    changeLanguage,
    t: i18n.t,
  };
};
