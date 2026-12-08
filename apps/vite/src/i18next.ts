import i18n from "i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import enTranslation from "../public/locales/en/translation.json";
import neTranslation from "../public/locales/ne/translation.json";

const languages = ["en", "ne"];
i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next) // bind react-i18next to the instance
  .init({
    resources: {
      en: { translation: enTranslation },
      ne: { translation: neTranslation },
    },
    fallbackLng: "en",
    load: "languageOnly",
    nonExplicitSupportedLngs: true,
    debug: false,
    interpolation: {
      escapeValue: false, // not needed for react!!
    },
    supportedLngs: languages,
  });

export default i18n;
